import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

const linkClass = "font-medium text-indigo-700 hover:underline";

export function NewsBody({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4 text-base leading-relaxed text-zinc-700">
      {paragraphs.map((para) => (
        <p key={para.slice(0, 48)}>{renderInline(para)}</p>
      ))}
    </div>
  );
}

function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return tokens.filter(Boolean).map((token, i) => {
    const bold = token.match(/^\*\*([^*]+)\*\*$/);
    if (bold) {
      return (
        <strong key={i} className="font-semibold text-zinc-900">
          {bold[1]}
        </strong>
      );
    }
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith("/")) {
        return (
          <Link key={i} href={href} className={linkClass}>
            {label}
          </Link>
        );
      }
      return (
        <a key={i} href={href} className={linkClass} rel="noopener noreferrer" target="_blank">
          {label}
        </a>
      );
    }
    return <span key={i}>{token}</span>;
  });
}
