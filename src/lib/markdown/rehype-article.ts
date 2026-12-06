import type { Element, ElementContent, Properties, Root } from "hast";
import { visit } from "unist-util-visit";

const COPY_ICON_PATH =
  "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z";
const CHECK_ICON_PATH =
  "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z";

const EXTERNAL_HREF_PATTERN = /^[a-z][a-z0-9+.-]*:/i;

function isElement(node: unknown): node is Element {
  return typeof node === "object" && node !== null && (node as Element).type === "element";
}

function hasMeaningfulContent(node: Element): ElementContent[] {
  return node.children.filter((child) => !(child.type === "text" && child.value.trim() === ""));
}

function classNames(properties: Properties | undefined): string[] {
  const className = properties?.className;
  if (!Array.isArray(className)) return [];
  return className.filter((value): value is string => typeof value === "string");
}

function createIcon(path: string, className: string): Element {
  return {
    type: "element",
    tagName: "svg",
    properties: {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 256 256",
      fill: "currentColor",
      className: [className],
      ariaHidden: "true",
    },
    children: [{ type: "element", tagName: "path", properties: { d: path }, children: [] }],
  };
}

function resolveLanguage(pre: Element, code: Element): string {
  const dataLanguage = pre.properties?.dataLanguage;
  if (typeof dataLanguage === "string" && dataLanguage.length > 0) return dataLanguage;

  for (const className of classNames(code.properties)) {
    const match = /^language-(.+)$/.exec(className);
    if (match) return match[1];
  }
  return "plaintext";
}

function extractImageChild(paragraph: Element): ElementContent | null {
  const content = hasMeaningfulContent(paragraph);
  if (content.length !== 1) return null;

  const only = content[0];
  if (!isElement(only)) return null;
  if (only.tagName === "img") return only;

  if (only.tagName === "a") {
    const linkContent = hasMeaningfulContent(only);
    if (linkContent.length === 1 && isElement(linkContent[0]) && linkContent[0].tagName === "img") return only;
  }
  return null;
}

function demoteBodyHeadings(tree: Root) {
  visit(tree, "element", (node) => {
    if (node.tagName === "h1") {
      node.tagName = "h2";
    }
  });
}

function wrapStandaloneImages(tree: Root) {
  visit(tree, "element", (node, index, parent) => {
    if (node.tagName !== "p" || index === undefined || !parent) return;

    const imageChild = extractImageChild(node);
    if (!imageChild) return;

    parent.children[index] = {
      type: "element",
      tagName: "figure",
      properties: { className: ["article-figure"] },
      children: [imageChild],
    };
  });
}

function wrapTables(tree: Root) {
  visit(tree, "element", (node, index, parent) => {
    if (node.tagName !== "table" || index === undefined || !parent) return;

    parent.children[index] = {
      type: "element",
      tagName: "div",
      properties: { className: ["table-scroll"] },
      children: [node],
    };
  });
}

function markExternalLinks(tree: Root) {
  visit(tree, "element", (node) => {
    if (node.tagName !== "a") return;

    const href = node.properties?.href;
    if (typeof href !== "string") return;
    if (href.startsWith("/") || href.startsWith("#") || !EXTERNAL_HREF_PATTERN.test(href)) return;

    node.properties.target = "_blank";
    node.properties.rel = ["noreferrer", "noopener"];
  });
}

function decorateCodeBlocks(tree: Root) {
  visit(tree, "element", (node, index, parent) => {
    if (node.tagName !== "pre" || index === undefined || !parent) return;

    const code = node.children.find((child): child is Element => isElement(child) && child.tagName === "code");
    if (!code) return;

    const header: Element = {
      type: "element",
      tagName: "div",
      properties: { className: ["code-block__header"] },
      children: [
        {
          type: "element",
          tagName: "span",
          properties: { className: ["code-block__lang"] },
          children: [{ type: "text", value: resolveLanguage(node, code) }],
        },
        {
          type: "element",
          tagName: "button",
          properties: {
            type: "button",
            className: ["code-block__copy"],
            ariaLabel: "コードをコピー",
            dataCodeCopy: "",
          },
          children: [
            createIcon(COPY_ICON_PATH, "code-block__icon code-block__icon--copy"),
            createIcon(CHECK_ICON_PATH, "code-block__icon code-block__icon--check"),
            {
              type: "element",
              tagName: "span",
              properties: { dataCodeCopyLabel: "" },
              children: [{ type: "text", value: "コピー" }],
            },
          ],
        },
      ],
    };

    const liveRegion: Element = {
      type: "element",
      tagName: "span",
      properties: { className: ["sr-only"], ariaLive: "polite", dataCodeCopyStatus: "" },
      children: [],
    };

    parent.children[index] = {
      type: "element",
      tagName: "div",
      properties: { className: ["code-block"] },
      children: [header, node, liveRegion],
    };
  });
}

export function rehypeArticle() {
  return (tree: Root) => {
    demoteBodyHeadings(tree);
    wrapStandaloneImages(tree);
    wrapTables(tree);
    markExternalLinks(tree);
    decorateCodeBlocks(tree);
  };
}
