import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { createReader } from "@keystatic/core/reader";
import React, { createElement, type ReactNode } from "react";
import keystaticConfig from "../../../../../keystatic.config";
import { publicImageSize } from "./imageSize";

const { Node: AstNode } = Markdoc.Ast;

const config: Config = {
  nodes: {
    paragraph: { ...Markdoc.nodes.paragraph, render: "P" },
    heading: { ...Markdoc.nodes.heading, render: "Heading" },
    list: { ...Markdoc.nodes.list, render: "List" },
    item: { ...Markdoc.nodes.item, render: "Item" },
    blockquote: { ...Markdoc.nodes.blockquote, render: "Quote" },
    hr: { ...Markdoc.nodes.hr, render: "Hr" },
    strong: { ...Markdoc.nodes.strong, render: "Strong" },
    em: { ...Markdoc.nodes.em, render: "Em" },
    link: { ...Markdoc.nodes.link, render: "A" },
  },
};

// Текст розділу: світлий (`ink`), не сірий. Відступи між блоками дає батьківський flex (gap-6).
const components = {
  P: ({ children }: { children?: ReactNode }) => (
    <p className="font-sans text-case-body text-ink">{children}</p>
  ),
  // H1 і H2 стають заголовками розділів (див. нижче); тут лише глибші рівні всередині розділу.
  Heading: ({ level, children }: { level: number; children?: ReactNode }) =>
    createElement(`h${Math.min(Math.max(level, 3), 4)}`, { className: "font-serif text-case-value text-ink" }, children),
  List: ({ ordered, children }: { ordered?: boolean; children?: ReactNode }) =>
    createElement(
      ordered ? "ol" : "ul",
      {
        className: `flex flex-col gap-2 pl-6 font-sans text-case-body text-ink ${ordered ? "list-decimal" : "list-disc"}`,
      },
      children,
    ),
  Item: ({ children }: { children?: ReactNode }) => <li>{children}</li>,
  Quote: ({ children }: { children?: ReactNode }) => (
    <blockquote className="border-l border-line pl-6 font-serif text-case-value italic text-ink-muted">
      {children}
    </blockquote>
  ),
  Hr: () => <hr className="border-line" />,
  Strong: ({ children }: { children?: ReactNode }) => <strong className="font-medium">{children}</strong>,
  Em: ({ children }: { children?: ReactNode }) => <em className="italic">{children}</em>,
  A: ({ href, children }: { href?: string; children?: ReactNode }) => (
    <a
      href={href}
      className="text-ink underline decoration-1 underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {children}
    </a>
  ),
};

type Img = { src: string; alt: string; width: number; height: number };
type Item = { t: "h"; title: string } | { t: "block"; node: Node } | { t: "img"; img: Img };
const pad = (n: number) => String(n).padStart(2, "0");

function textOf(node: Node): string {
  let out = "";
  for (const n of node.walk()) if (n.type === "text") out += String(n.attributes.content ?? "");
  return out.trim();
}

/**
 * Плаский список елементів з тексту: заголовки H1/H2, блоки й картинки. Картинки, що стоять усередині
 * абзацу (так їх зберігає редактор), виймаються з нього окремими елементами, текст навколо лишається
 * абзацами. Розміри картинок беруться з файлу в `public`, щоб next/image знав пропорції.
 */
function toItems(root: Node): Item[] {
  const items: Item[] = [];
  for (const child of root.children) {
    if (child.type === "heading" && Number(child.attributes.level) <= 2) {
      items.push({ t: "h", title: textOf(child) });
    } else if (child.type === "paragraph") {
      const inline = child.children[0];
      let buf: Node[] = [];
      const flush = () => {
        // Переноси рядків і пробіли між картинками не є текстом: інакше вони розірвали б галерею.
        const meaningful = buf.some((n) =>
          n.type === "text" ? String(n.attributes.content ?? "").trim() !== "" : n.type !== "softbreak" && n.type !== "hardbreak",
        );
        if (meaningful) items.push({ t: "block", node: new AstNode("paragraph", {}, [new AstNode("inline", {}, buf)]) });
        buf = [];
      };
      for (const n of inline?.children ?? []) {
        if (n.type === "image" && typeof n.attributes.src === "string") {
          flush();
          const size = publicImageSize(n.attributes.src);
          if (size) {
            items.push({
              t: "img",
              img: { src: n.attributes.src, alt: String(n.attributes.alt ?? ""), ...size },
            });
          }
        } else {
          buf.push(n);
        }
      }
      flush();
    } else {
      items.push({ t: "block", node: child });
    }
  }
  return items;
}

/** Блок: група текстових елементів (абзаци, списки, заголовки) і група картинок після неї. */
type TextItem = { kind: "node"; node: Node } | { kind: "h"; title: string };
type Block = { texts: TextItem[]; imgs: Img[] };

/**
 * Вміст за порядком у блоки: поспіль текст, потім поспіль картинки — це один блок; текст, що іде
 * після картинок, починає наступний блок. Блок може не мати тексту (починається з картинок) або
 * картинок (кінець тексту).
 */
function toBlocks(items: Item[]): Block[] {
  const blocks: Block[] = [];
  let cur: Block | null = null;
  for (const item of items) {
    if (item.t === "img") {
      if (!cur) blocks.push((cur = { texts: [], imgs: [] }));
      cur.imgs.push(item.img);
    } else {
      if (!cur || cur.imgs.length > 0) blocks.push((cur = { texts: [], imgs: [] }));
      cur.texts.push(item.t === "h" ? { kind: "h", title: item.title } : { kind: "node", node: item.node });
    }
  }
  return blocks;
}

function renderBlock(node: Node, key: number) {
  const tree = Markdoc.transform(node, config) as RenderableTreeNode;
  return <React.Fragment key={key}>{Markdoc.renderers.react(tree, React, { components })}</React.Fragment>;
}

/** Три тонкі концентричні кола `accent` з низькою прозорістю і цятка на колі: декор, без руху. */
function Rings({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className={`relative aspect-square ${className}`}>
      <span className="absolute inset-0 m-auto size-full rounded-full border border-accent/20" />
      <span className="absolute inset-0 m-auto size-2/3 rounded-full border border-accent/20" />
      <span className="absolute inset-0 m-auto size-1/3 rounded-full border border-accent/20" />
      <span className="absolute top-1/6 right-1/6 size-2 rounded-full bg-accent" />
    </div>
  );
}

/**
 * Три тонкі діагональні лінії `accent` з низькою прозорістю і цятка на кінці: декор парних блоків
 * (02, 04, …) замість кіл. На головній і в «Про мене» ліній, окрім горизонтальних тонких розділювачів,
 * немає (лише кола-орбіти), тож мотив простий і власний. Без руху, `aria-hidden`.
 */
function Lines({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className={`relative aspect-square ${className}`}>
      <span className="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-accent/20" />
      <span className="absolute top-1/3 left-1/6 h-px w-2/3 -rotate-45 bg-accent/20" />
      <span className="absolute top-2/3 left-1/6 h-px w-2/3 -rotate-45 bg-accent/20" />
      <span className="absolute top-1/6 right-1/6 size-2 rounded-full bg-accent" />
    </div>
  );
}

/**
 * Картинка на тонкій панелі: широка на всю ширину панелі, висока (висота більша за ширину) по центру
 * не вища за `maxH` висоти вікна (`max-h-tall` у колонці, `max-h-tall-grid` у сітці); без обрізання.
 */
function Panel({ img, tall, sizes }: { img: Img; tall: string; sizes: string }) {
  const isTall = img.height > img.width;
  return (
    <div className={`flex justify-center border border-line ${isTall ? "bg-surface p-6" : ""}`}>
      <Image
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        sizes={sizes}
        className={isTall ? `h-auto w-auto max-w-full ${tall}` : "h-auto w-full"}
      />
    </div>
  );
}

/**
 * Текст кейсу (поле `content`, Markdoc) блоками майже на екран. Блок: з одного боку колонка картинок
 * (до 44rem, всі панелі однієї ширини; перша картинка групи), з іншого текст (друга картинка групи стоїть під текстом, не ширше 34rem)
 * (1.25rem, до 34rem, по центру колонки по вертикалі) з великим контурним номером 01, 02, …, тонкою
 * лінією до тексту й декором (кола). Блок 1: картинки ліворуч, блок 2 навпаки і так далі. Решта
 * картинок групи йде під блоком сіткою (3 колонки на 1440, 2 на 768, 1 на 375, плитки однакової
 * ширини). Порожній бік заповнює `Rings`. Нижче lg текст, потім картинки. Серверний компонент у
 * кеші: текст фіксується збіркою.
 */
export async function CaseBody({ slug }: { slug: string }) {
  "use cache";
  cacheLife("max");
  const reader = createReader(process.cwd(), keystaticConfig);
  const entry = await reader.collections.work.read(slug);
  if (!entry) return null;
  const { node } = await entry.content();
  const blocks = toBlocks(toItems(node));

  return (
    <div>
      {blocks.map((block, bi) => {
        const imagesLeft = bi % 2 === 0;
        // Непарні блоки (01, 03, …) кола, парні (02, 04, …) діагональні лінії.
        const Motif = bi % 2 === 0 ? Rings : Lines;
        const first = block.imgs[0];
        const second = block.imgs[1];
        const rest = block.imgs.slice(2);
        const textCol = imagesLeft ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-5 lg:col-start-1";
        const imageCol = imagesLeft
          ? "lg:col-span-7 lg:col-start-1"
          : "lg:col-span-7 lg:col-start-6 lg:justify-self-end";
        return (
          <section key={bi} data-reveal className="border-t border-line py-8 md:py-block">
            <div className="grid grid-cols-1 gap-8 lg:min-h-fold lg:grid-cols-12 lg:content-center lg:gap-x-8 lg:gap-y-0">
              <div className={`relative flex flex-col gap-4 lg:row-start-1 ${textCol} ${second ? "lg:self-end" : "lg:self-center"}`}>
                <div className="flex items-center justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="wk-outline font-serif text-case-bignum font-normal italic opacity-50"
                  >
                    {pad(bi + 1)}
                  </span>
                  <Motif className="w-1/4 translate-x-1/4" />
                </div>
                <div className="h-px w-full bg-line" />
                <div className="flex max-w-copy flex-col gap-4">
                  {block.texts.length > 0 ? (
                    block.texts.map((t, ti) =>
                      t.kind === "h" ? (
                        <h2 key={ti} className="font-serif text-case-section font-normal text-ink">
                          {t.title}
                        </h2>
                      ) : (
                        renderBlock(t.node, ti)
                      ),
                    )
                  ) : (
                    <Motif className="w-1/2" />
                  )}
                </div>
              </div>
              {/* Перша картинка в колонці картинки; на мобільному порядок: текст, перша, друга. */}
              <div className={`flex w-full max-w-column flex-col gap-3 lg:row-span-2 lg:row-start-1 lg:self-center ${imageCol}`}>
                {first ? (
                  <Panel img={first} tall="max-h-tall" sizes="(min-width: 1024px) 704px, 100vw" />
                ) : (
                  <Motif className="mx-auto w-full max-w-figure" />
                )}
              </div>
              {/* Друга картинка (якщо рівно дві або більше) під текстом, не ширше за текст. */}
              {second ? (
                <div className={`w-full max-w-copy lg:row-start-2 lg:mt-8 lg:self-start ${textCol}`}>
                  <Panel img={second} tall="max-h-tall" sizes="(min-width: 1024px) 544px, 100vw" />
                </div>
              ) : null}
            </div>
            {rest.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 items-start gap-3 md:mt-block md:grid-cols-2 xl:grid-cols-3">
                {rest.map((img, i) => (
                  <Panel
                    key={i}
                    img={img}
                    tall="max-h-tall-grid"
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                ))}
              </div>
            ) : null}
          </section>
        );
      })}
      <div className="border-t border-line" />
    </div>
  );
}
