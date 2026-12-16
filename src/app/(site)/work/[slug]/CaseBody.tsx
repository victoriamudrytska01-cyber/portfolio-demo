import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import { cacheLife } from "next/cache";
import { createReader } from "@keystatic/core/reader";
import React, { createElement, type ReactNode } from "react";
import keystaticConfig from "../../../../../keystatic.config";
import { publicImageSize } from "./imageSize";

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
    image: {
      ...Markdoc.nodes.image,
      render: "Img",
      attributes: {
        ...Markdoc.nodes.image.attributes,
        width: { type: Number },
        height: { type: Number },
      },
    },
  },
};

const components = {
  P: ({ children }: { children?: ReactNode }) => (
    <p className="mt-6 font-sans text-body text-ink first:mt-0">{children}</p>
  ),
  // Єдиний h1 на сторінці — назва кейсу, тож заголовки тексту починаються з h2.
  Heading: ({ level, children }: { level: number; children?: ReactNode }) => {
    const tag = `h${Math.min(Math.max(level, 2), 4)}`;
    const style =
      tag === "h2" ? "mt-stack font-serif text-lead text-ink" : "mt-8 font-sans text-body font-medium text-ink";
    return createElement(tag, { className: `${style} first:mt-0` }, children);
  },
  List: ({ ordered, children }: { ordered?: boolean; children?: ReactNode }) =>
    createElement(
      ordered ? "ol" : "ul",
      {
        className: `mt-6 flex flex-col gap-2 pl-6 font-sans text-body text-ink ${ordered ? "list-decimal" : "list-disc"}`,
      },
      children,
    ),
  Item: ({ children }: { children?: ReactNode }) => <li>{children}</li>,
  Quote: ({ children }: { children?: ReactNode }) => (
    <blockquote className="mt-6 border-l border-line pl-6 font-serif italic text-lead text-ink-muted">
      {children}
    </blockquote>
  ),
  Hr: () => <hr className="mt-stack border-line" />,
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
  // span, а не figure: у тексті з адмінки картинка може стояти всередині абзацу.
  Img: ({ src, alt, width, height }: { src: string; alt?: string; width?: number; height?: number }) =>
    width && height ? (
      <span className="mt-8 block first:mt-0">
        <Image
          src={src}
          alt={alt ?? ""}
          width={width}
          height={height}
          sizes="(min-width: 768px) 720px, 100vw"
          className="h-auto w-full"
        />
      </span>
    ) : null,
};

/** Додає до кожної картинки розміри з файлу, щоб next/image знав пропорції. */
function withImageSizes(node: Node) {
  for (const n of node.walk()) {
    if (n.type === "image" && typeof n.attributes.src === "string") {
      const size = publicImageSize(n.attributes.src);
      if (size) Object.assign(n.attributes, size);
    }
  }
}

/**
 * Текст кейсу (поле `content`, Markdoc) з картинками в тому порядку, як у адмінці. Серверний
 * компонент у кеші: текст фіксується збіркою, як і список на /work.
 */
export async function CaseBody({ slug }: { slug: string }) {
  "use cache";
  cacheLife("max");
  const reader = createReader(process.cwd(), keystaticConfig);
  const entry = await reader.collections.work.read(slug);
  if (!entry) return null;
  const { node } = await entry.content();
  withImageSizes(node);
  const tree = Markdoc.transform(node, config) as RenderableTreeNode;
  return <>{Markdoc.renderers.react(tree, React, { components })}</>;
}
