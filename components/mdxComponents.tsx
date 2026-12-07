import type { ComponentPropsWithoutRef, HTMLAttributes } from "react";
import Link from "next/link";
import { highlight } from "sugar-high";

type Props = HTMLAttributes<HTMLElement>;

interface TableData {
  headers: string[];
  rows: string[][];
}

const components = {
  h1: (props: Props) => (
    <h1
      className="text-5xl md:text-6xl lg:text-7xl font-light pt-12 mb-12 text-(--mdx-heading,#09090b) tracking-tighter leading-[1.1]"
      {...props}
    />
  ),
  h2: (props: Props) => (
    <h2
      className="text-3xl md:text-4xl lg:text-5xl font-medium mt-16 mb-6 text-(--mdx-heading,#09090b) tracking-tight leading-tight"
      {...props}
    />
  ),
  h3: (props: Props) => (
    <h3
      className="text-2xl md:text-3xl lg:text-4xl font-medium mt-12 mb-4 text-(--mdx-heading,#09090b) tracking-tight leading-snug"
      {...props}
    />
  ),

  p: ({ children, ...props }: Props) => (
    <p
      className="text-lg leading-[1.85] text-(--mdx-body,#27272a) mb-8 antialiased"
      {...props}
    >
      {children}
    </p>
  ),

  blockquote: (props: Props) => (
    <blockquote className="relative my-12 py-1 pl-8 border-l-2 border-(--mdx-quote-border,#18181b)">
      <div
        className="italic text-2xl md:text-3xl text-(--mdx-quote-text,#18181b) leading-relaxed"
        {...props}
      />
    </blockquote>
  ),

  code: ({ children, ...props }: Props) => {
    const codeHTML = highlight(String(children ?? ""));
    return (
      <code
        className="font-mono text-[14px] bg-(--mdx-code-bg,#f4f4f5) text-(--mdx-code-text,#18181b) px-1.5 py-0.5 rounded transition-colors border border-(--mdx-code-border,#e4e4e7)"
        dangerouslySetInnerHTML={{ __html: codeHTML }}
        {...props}
      />
    );
  },

  a: ({ href, children, ...props }: ComponentPropsWithoutRef<"a">) => {
    const isAmazon = href?.includes("amazon.com");
    let finalHref = href;

    if (isAmazon && href) {
      try {
        const url = new URL(href);
        url.searchParams.set("tag", "nulspaces-20");
        finalHref = url.toString();
      } catch {
        finalHref = href;
      }
    }

    const className =
      "font-medium text-(--mdx-link,#09090b) underline decoration-(--mdx-link-underline,#a1a1aa) underline-offset-[5px] hover:decoration-(--mdx-link-hover,#09090b) transition-all cursor-pointer";

    if (finalHref?.startsWith("/")) {
      return (
        <Link href={finalHref} className={className} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <a
        href={finalHref}
        target="_blank"
        rel={isAmazon ? "noopener noreferrer sponsored" : "noopener noreferrer"}
        className={className}
        {...props}
      >
        {children}
      </a>
    );
  },

  span: (props: Props) => (
    <span
      className="font-mono text-[11px] uppercase tracking-[0.2em] text-(--mdx-kicker,#52525b) mt-16 mb-4 block"
      {...props}
    />
  ),

  ul: (props: Props) => (
    <ul
      className="text-lg list-disc pl-6 mb-8 space-y-3 text-(--mdx-body,#27272a)"
      {...props}
    />
  ),
  ol: (props: Props) => (
    <ol
      className="text-lg list-decimal pl-6 mb-8 space-y-3 text-(--mdx-body,#27272a)"
      {...props}
    />
  ),
  li: (props: Props) => <li className="pl-2" {...props} />,

  Table: ({ data }: { data: TableData }) => (
    <div className="my-10 overflow-x-auto border-y border-(--mdx-border,#e4e4e7)">
      <table className="w-full font-mono text-[13px] text-left">
        <thead>
          <tr className="text-(--mdx-table-head,#52525b) uppercase tracking-tighter">
            {data.headers.map((h, i) => (
              <th key={i} className="py-4 px-3 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-(--mdx-border-subtle,#f4f4f5)">
          {data.rows.map((row, i) => (
            <tr
              key={i}
              className="hover:bg-(--mdx-row-hover,#fafafa) transition-colors"
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className="py-4 px-3 text-(--mdx-table-cell,#3f3f46)"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

export const mdxComponents = components;
