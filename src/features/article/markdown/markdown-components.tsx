import Image from "next/image";
import Link from "next/link";
import type { MDXRemoteProps } from "next-mdx-remote";
import { judgeAndExtractImgNode } from "@/features/article/markdown/utils/parseReactNode";
import CodeBlock from "./components/code/CodeBlock";

export function articleMarkdownComponents(components: MDXRemoteProps["components"]): MDXRemoteProps["components"] {
  return {
    ...components,

    h1: ({ children, id }) => {
      return (
        <h2
          className="mt-14 mb-5 scroll-mt-20 border-border/80 border-b pb-3 font-semibold text-2xl text-foreground leading-snug tracking-tight first:mt-0 md:text-[1.75rem]"
          id={id}
        >
          {children}
        </h2>
      );
    },
    h2: ({ children, id }) => {
      return (
        <h2
          className="mt-14 mb-5 scroll-mt-20 border-border/80 border-b pb-3 font-semibold text-2xl text-foreground leading-snug tracking-tight first:mt-0 md:text-[1.75rem]"
          id={id}
        >
          {children}
        </h2>
      );
    },
    h3: ({ children, id }) => {
      return (
        <h3 className="mt-10 mb-4 scroll-mt-20 font-semibold text-foreground text-xl leading-snug" id={id}>
          {children}
        </h3>
      );
    },
    h4: ({ children, id }) => {
      return (
        <h4 className="mt-8 mb-3 font-semibold text-foreground text-lg" id={id}>
          {children}
        </h4>
      );
    },
    h5: ({ children, id }) => {
      return (
        <h5 className="mt-8 mb-2 font-semibold text-base text-foreground" id={id}>
          {children}
        </h5>
      );
    },
    h6: ({ children, id }) => {
      return (
        <h6 className="mt-8 mb-2 font-semibold text-foreground text-sm" id={id}>
          {children}
        </h6>
      );
    },

    hr: () => {
      return (
        <hr className="my-12 aspect-[102/8] h-full w-full border-none bg-[length:100%] bg-[url('/image/hr/hr-kota-sp.svg')] bg-no-repeat opacity-80 md:aspect-[149/8] md:bg-[url('/image/hr/hr-kota.svg')] dark:bg-[url('/image/hr/hr-kota-sp-dark.svg')] dark:md:bg-[url('/image/hr/hr-kota-dark.svg')]" />
      );
    },

    /* Table */
    table: ({ children }) => {
      return (
        <div className="my-6 overflow-x-auto rounded-lg border border-border/80">
          <table className="w-full table-auto border-collapse text-left text-sm">{children}</table>
        </div>
      );
    },
    th: ({ children }) => {
      return (
        <th className="border-border/80 border-b bg-surface-muted px-4 py-2.5 align-middle font-semibold text-foreground">
          {children}
        </th>
      );
    },
    td: ({ children }) => {
      return <td className="border-border/60 border-t px-4 py-3 text-foreground">{children}</td>;
    },

    p: (props) => {
      const imgNodeResult = judgeAndExtractImgNode(props.children);
      if (imgNodeResult.isImage) {
        return (
          <figure className="my-7 overflow-hidden rounded-xl border border-border/70 bg-surface-muted">
            <Image
              src={imgNodeResult.imgNodeData?.src ?? ""}
              alt={imgNodeResult.imgNodeData?.alt ?? ""}
              width={1_024}
              height={576}
              quality={75}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="h-auto w-full object-contain"
            />
          </figure>
        );
      }
      return <p className="mb-5 break-words text-foreground">{props.children}</p>;
    },

    a: ({ href, children }) => {
      const isInternalLink = href ? href.startsWith("/") : false;
      const className =
        "font-medium text-primary underline decoration-primary/45 underline-offset-4 hover:text-primary-hover";
      return isInternalLink ? (
        <Link href={href ?? "#"} className={className}>
          {children}
        </Link>
      ) : (
        <a href={href} className={className} target="_blank" rel="noreferrer noopener">
          {children}
        </a>
      );
    },

    /* List */
    ul: ({ children }) => {
      return (
        <ul className="mb-5 ml-6 list-outside list-disc space-y-1.5 marker:text-primary/70 [&_ul]:mt-2 [&_ul]:mb-0 [&_ul]:ml-6 [&_ul]:list-circle [&_ul_ul]:list-square">
          {children}
        </ul>
      );
    },
    ol: ({ children }) => {
      return (
        <ol className="mb-5 ml-6 list-outside list-decimal space-y-1.5 marker:text-primary/70 [&_ol]:mt-2 [&_ol]:mb-0 [&_ol]:ml-6 [&_ol]:list-lower_alpha [&_ol_ol]:list-lower_roman">
          {children}
        </ol>
      );
    },
    li: ({ children }) => {
      return <li className="pl-1 text-foreground leading-relaxed">{children}</li>;
    },
    blockquote: ({ children }) => {
      return (
        <blockquote className="my-7 rounded-r-xl border-primary/45 border-l-2 bg-surface/65 px-5 py-4 align-middle text-foreground-muted">
          <div className="[&_p:last-child]:mb-0">{children}</div>
        </blockquote>
      );
    },

    pre: (props) => {
      const preNode = props.children;
      const isChildCodeBlock = (() => {
        if (!preNode) return false;
        const children = Array.isArray(preNode) ? preNode : [preNode];
        if (children.length !== 1) return false;
        return children[0].type.name === "code";
      })();

      if (isChildCodeBlock) {
        return <CodeBlock>{preNode}</CodeBlock>;
      }

      return <pre>{preNode}</pre>;
    },

    code: (props) => {
      return (
        <code className="rounded-md bg-primary-soft px-1.5 py-0.5 font-monospace text-[0.9em] text-foreground">
          {props.children}
        </code>
      );
    },
  };
}
