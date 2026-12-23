import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { createReader } from "@keystatic/core/reader";
import { SplitWords } from "@/lib/SplitWords";
import React, { createElement, type ReactNode } from "react";
import keystaticConfig from "../../../../../keystatic.config";
import { CaseLabel } from "./CaseLabel";
import { CaseLanguage } from "./CaseLanguage";
import { publicImageSize } from "./imageSize";

const { Node: AstNode } = Markdoc.Ast;

const config: Config = {
  nodes: {
    paragraph: { ...Markdoc.nodes.paragraph, render: "P" },
    // Стандартний heading має власний `transform`, що віддає голий h1–h6 повз `render`, тож замінюємо його.
    heading: {
      ...Markdoc.nodes.heading,
      transform: (node, config) =>
        new Markdoc.Tag("Heading", { level: node.attributes.level }, node.transformChildren(config)),
    },
    // list та item так само мають власний `transform` (голі ul, ol, li), тому замінюємо і його.
    list: {
      ...Markdoc.nodes.list,
      transform: (node, config) =>
        new Markdoc.Tag("List", { ordered: node.attributes.ordered }, node.transformChildren(config)),
    },
    item: {
      ...Markdoc.nodes.item,
      transform: (node, config) => new Markdoc.Tag("Item", {}, node.transformChildren(config)),
    },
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
    createElement(`h${Math.min(Math.max(level, 3), 4)}`, { className: "font-serif text-case-fact text-ink" }, children),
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
type Item = { t: "h"; title: string } | { t: "block"; node: Node } | { t: "img"; img: Img } | { t: "break" };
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
    if (child.type === "hr") {
      // Горизонтальна лінія в тексті з адмінки: межа блоків (щоб абзац без картинок не зливався з наступним).
      items.push({ t: "break" });
    } else if (child.type === "heading" && Number(child.attributes.level) <= 2) {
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
    if (item.t === "break") {
      cur = null;
      continue;
    }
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
    <div data-scroll="photo" className={`flex justify-center border border-line ${isTall ? "bg-surface p-6" : ""}`}>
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

/** Вертикальний екран телефона: висота не менша за 1.5 ширини. */
const isPhone = (img: Img) => img.height >= img.width * 1.5;

/**
 * Екрани телефонів однієї групи без панелей, рамок і фону: кути трохи заокруглені, тінь м'яка.
 * Композиція: 2 екрани у ряд (другий нижче на 2.5rem), 3 у ряд (середній нижче), 4 сіткою 2×2 (у
 * кожному ряду правий нижче). Усі однакової ширини, проміжок 1rem, висота з пропорцій. На 375 px по
 * 2 в ряд. `staggerOdd`: парні за порядком екрани (2-й, 4-й, …) нижче.
 */
function PhoneComposition({ imgs, sizes }: { imgs: Img[]; sizes: string }) {
  const n = imgs.length;
  const cols = n === 1 ? "grid-cols-1 w-3/5" : n === 3 ? "grid-cols-2 md:grid-cols-3 w-full" : "grid-cols-2 w-full";
  return (
    <div className={`grid items-start gap-4 ${cols}`}>
      {imgs.map((img, i) => (
        <Image
          key={i}
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          sizes={sizes}
          className={`h-auto w-full rounded-phone shadow-phone ${i % 2 === 1 ? "mt-phone" : ""}`}
        />
      ))}
    </div>
  );
}

/** Решта екранів телефонів (5-й і далі): ряд по 2–4 екрани на всю ширину, парні нижче. */
function PhoneRow({ imgs }: { imgs: Img[] }) {
  return (
    <div className="mt-8 grid grid-cols-2 items-start gap-4 md:mt-block md:grid-cols-3 xl:grid-cols-4">
      {imgs.map((img, i) => (
        <Image
          key={i}
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className={`h-auto w-full rounded-phone shadow-phone ${i % 2 === 1 ? "mt-phone" : ""}`}
        />
      ))}
    </div>
  );
}

/** Екрани телефона сіткою по два в ряд на одній лінії, з тими самими кутами й тінню, що в PhoneComposition. */
function PhoneGrid({ imgs }: { imgs: Img[] }) {
  return (
    <div className="grid grid-cols-2 items-start gap-4">
      {imgs.map((img, i) => (
        <Image
          key={i}
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="h-auto w-full rounded-phone shadow-phone"
        />
      ))}
    </div>
  );
}

/** Дрібна мітка над схемою й над сіткою вайфреймів (стиль дрібних міток сайту). */
const microLabel = "font-sans text-case-label uppercase tracking-widest text-ink-muted";

/**
 * Сітка вайфреймів під рядом блока на повну ширину (змішана композиція): від lg усі екрани одним
 * рядом порівну на всю ширину, на 768 px по 7 у два ряди, на 375 px по 4; проміжок 0.5rem. Без розсувки, панелей і
 * рамок; екрани трохи яскравіші (`brightness-125`). Клітинки `wf-cell`, сітка `wf-grid` у WorkPage.css.
 */
function WireframeGrid({ phones }: { phones: Img[] }) {
  return (
    <div className="wf-grid">
      {phones.map((img, i) => (
        <div key={i} className="wf-cell">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(min-width: 1024px) 7vw, 25vw"
            className="rounded-phone object-contain brightness-125"
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Група екранів у блоці з трьох і більше: перші три не ширші за 20rem (на 768 px 12rem) і не вищі за
 * 42rem, середній трохи нижче (по 3 в ряд, на 375 px по 2); решта нижче компактним рядом, кожен не
 * ширший за 8rem. `end`: група притиснута до правого краю колонки, тобто до тексту (блок, де екрани ліворуч).
 * `level`: перші три екрани на одній верхній лінії, на 375 px теж по 3 в ряд.
 */
function ScreensComposition({ phones, end, level }: { phones: Img[]; end: boolean; level: boolean }) {
  const main = phones.slice(0, 3);
  const small = phones.slice(3);
  return (
    <div className="flex flex-col gap-8">
      <div className={`screens-main items-start ${end ? "screens--end" : ""} ${level ? "screens--level" : ""}`}>
        {main.map((img, i) => (
          <Image
            key={i}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="208px"
            className={`h-auto w-full max-h-phone-h rounded-phone object-contain shadow-phone ${i === 1 && !level ? "mt-phone" : ""}`}
          />
        ))}
      </div>
      {small.length > 0 ? (
        <div className={`screens-small items-start ${end ? "screens--end" : ""}`}>
          {small.map((img, i) => (
            <Image
              key={i}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="128px"
              className="h-auto w-full rounded-phone"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Рівна колонка (кейс Romolini): усі картинки блоку одна під одною на всю ширину колонки, без обмеження
 * висоти, тож ширина однакова в усіх блоках.
 */
function ColumnImages({ imgs }: { imgs: Img[] }) {
  return (
    <>
      {imgs.map((img, i) => (
        <div key={i} data-scroll="photo" className="border border-line">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="h-auto w-full"
          />
        </div>
      ))}
    </>
  );
}

/**
 * Текст кейсу (поле `content`, Markdoc) блоками майже на екран. Блок: з одного боку колонка картинок
 * (до 44rem, всі панелі однієї ширини; перша картинка групи), з іншого текст (друга картинка групи стоїть під текстом, не ширше 34rem)
 * (1.25rem, до 34rem, по центру колонки по вертикалі) з великим контурним номером 01, 02, …, тонкою
 * лінією до тексту й декором (кола). Блок 1: картинки ліворуч, блок 2 навпаки і так далі. Решта
 * картинок групи йде під блоком сіткою (3 колонки на 1440, 2 на 768, 1 на 375, плитки однакової
 * ширини). Порожній бік заповнює `Rings`. Нижче lg текст, потім картинки. Серверний компонент у
 * кеші: текст фіксується збіркою. Є український текст (`contentUk`): віддаються обидві версії, мову
 * вибирає `CaseLanguage`.
 */
export async function CaseBody({ slug }: { slug: string }) {
  "use cache";
  cacheLife("max");
  const reader = createReader(process.cwd(), keystaticConfig);
  const entry = await reader.collections.work.read(slug);
  if (!entry) return null;
  const { node } = await entry.content();
  const en = renderBlocks(toBlocks(toItems(node)), slug);
  const ukBlocks = toBlocks(toItems((await entry.contentUk()).node));
  if (ukBlocks.length === 0) return en;
  return <CaseLanguage en={en} uk={renderBlocks(ukBlocks, slug)} />;
}

function renderBlocks(blocks: Block[], slug: string) {
  return (
    <div>
      {blocks.map((block, bi) => {
        const imagesLeft = bi % 2 === 0;
        // Непарні блоки (01, 03, …) кола, парні (02, 04, …) діагональні лінії.
        const Motif = bi % 2 === 0 ? Rings : Lines;
        // Вертикальні екрани телефонів збираємо в композицію (перші 4 поруч з текстом, решта рядом під
        // блоком); решта картинок як було: перша в колонці, друга під текстом, інші сіткою.
        const phones = block.imgs.filter(isPhone);
        const others = block.imgs.filter((img) => !isPhone(img));
        // Змішана композиція: є горизонтальні картинки й понад 4 екрани телефонів: усе одним блоком у
        // колонці картинки (горизонтальні зверху, усі екрани рядами під ними).
        // Romolini й RentFlow: картинки лише в колонці, однакової ширини, по центру висоти тексту
        // (ColumnImages). Блок без картинок лишає декор.
        // Кейс про сайт: два знімки сторінок один над одним у тій самій рівній колонці.
        const pair = slug === "portfolio-site" && block.imgs.length === 2 && phones.length === 0;
        // Кейс про сайт: чотири екрани телефона сіткою 2×2 у рівній колонці (PhoneGrid).
        const quad = slug === "portfolio-site" && phones.length === 4 && others.length === 0;
        const even = pair || quad || ((slug === "romolini-redesign" || slug === "rentflow") && block.imgs.length > 0);
        const mixed = !even && phones.length > 4 && others.length > 0;
        // Три і більше екрани без змішаної композиції: ScreensComposition (три великі, решта малим рядом).
        const screens = !even && !mixed && phones.length >= 3;
        const compact = mixed || screens; // колонка тексту ~40%, екрани компактні
        const mainPhones = even || mixed || screens ? [] : phones.slice(0, 4);
        const restPhones = even || mixed || screens ? [] : phones.slice(4);
        const hasPhones = mainPhones.length > 0;
        const first = even || hasPhones || compact ? undefined : others[0];
        const second = even || mixed ? undefined : hasPhones || screens ? others[0] : others[1];
        const rest = even || mixed ? [] : hasPhones || screens ? others.slice(1) : others.slice(2);
        const textCol = imagesLeft ? "lg:col-start-2" : "lg:col-start-1";
        const imageCol = imagesLeft ? "lg:col-start-1" : "lg:col-start-2";
        return (
          <section key={bi} data-reveal data-line className="border-t border-line py-8 md:py-block">
            <div
              className={`${
                compact ? `case-block-w ${imagesLeft ? "case-block-w--img" : ""} ${screens ? "case-block-w--screens" : ""} ${mixed ? "case-block-w--flow" : ""} ` : `case-block ${imagesLeft ? "" : "case-block--flip"}`
              } grid grid-cols-1 gap-8 lg:gap-y-0 ${mixed ? "lg:items-stretch" : screens ? "lg:items-start" : "lg:min-h-fold lg:content-center"}`}
            >
              <div className={`relative flex flex-col gap-4 lg:row-start-1 ${textCol} ${mixed ? "lg:self-stretch" : screens ? "lg:self-start" : second ? "lg:self-end" : "lg:self-center"} ${even ? "lg:row-span-2" : ""}`}>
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
                        <h2 key={ti} data-scroll="words" className="font-serif text-case-section font-normal text-ink">
                          <SplitWords text={t.title} />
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
              <div
                className={`flex w-full flex-col gap-3 lg:row-span-2 lg:row-start-1 ${
                  mixed ? "lg:self-stretch" : screens && slug !== "norda" ? "lg:self-start" : "lg:self-center"
                } ${imageCol} ${quad ? "lg:pl-8" : ""}`}
              >
                {even ? (
                  quad ? <PhoneGrid imgs={phones} /> : <ColumnImages imgs={block.imgs} />
                ) : mixed ? (
                  <div className="lg:relative lg:min-h-0 lg:flex-1">
                    {/* Від lg група (підпис і схема) притиснута вправо, підпис по лівому краю схеми, верх
                        підпису на рівні верху цифри; схема вписується в висоту колонки з текстом. */}
                    <div className="flex flex-col gap-3 case-flow lg:absolute lg:bottom-0 lg:inset-x-0 lg:mx-auto lg:w-fit lg:max-w-full">
                      <CaseLabel name="userFlow" className={`${microLabel} lg:absolute lg:bottom-full lg:left-0 lg:mb-3 lg:whitespace-nowrap`} />
                      {others.map((img, i) => (
                        <Image
                          key={i}
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          sizes="(min-width: 1024px) 60vw, 100vw"
                          className="h-auto w-full object-contain object-left lg:h-full lg:w-auto lg:max-w-full"
                        />
                      ))}
                    </div>
                  </div>
                ) : screens ? (
                  <ScreensComposition phones={phones} end={imagesLeft} level={slug === "norda"} />
                ) : hasPhones ? (
                  <PhoneComposition imgs={mainPhones} sizes="(min-width: 1024px) 40vw, 50vw" />
                ) : first ? (
                  <Panel img={first} tall="max-h-tall" sizes="(min-width: 1024px) 704px, 100vw" />
                ) : (
                  <Motif className="mx-auto w-full max-w-figure" />
                )}
              </div>
              {/* Друга картинка (якщо рівно дві або більше) під текстом, не ширше за текст. */}
              {second ? (
                <div className={`w-full lg:row-start-2 lg:mt-8 lg:self-start ${textCol}`}>
                  <Image
                    src={second.src}
                    alt={second.alt}
                    width={second.width}
                    height={second.height}
                    sizes="(min-width: 1024px) 544px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
              ) : null}
            </div>
            {mixed ? (
              <div className="mt-8 flex flex-col gap-3 md:mt-block">
                <CaseLabel name="wireframes" className={microLabel} />
                <WireframeGrid phones={phones} />
              </div>
            ) : null}
            {restPhones.length > 0 ? <PhoneRow imgs={restPhones} /> : null}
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
