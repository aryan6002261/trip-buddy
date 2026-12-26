import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ExternalLink } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = '' }) => {
  return (
    <div className={`markdown-body text-on-surface/90 ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ ...props }) => (
            <h1
              className="font-display text-lg font-semibold text-on-surface mt-4 mb-2 pb-1.5 border-b border-outline-variant"
              {...props}
            />
          ),
          h2: ({ ...props }) => (
            <h2 className="text-sm font-semibold text-primary mt-4 mb-1.5" {...props} />
          ),
          h3: ({ ...props }) => (
            <h3 className="text-sm font-semibold text-on-surface mt-3 mb-1" {...props} />
          ),
          p: ({ ...props }) => (
            <p className="text-on-surface-variant leading-relaxed my-2 text-[13.5px]" {...props} />
          ),
          strong: ({ ...props }) => (
            <strong className="font-semibold text-on-surface" {...props} />
          ),
          em: ({ ...props }) => (
            <em className="italic text-on-surface/90" {...props} />
          ),
          ul: ({ ...props }) => (
            <ul
              className="list-disc list-outside pl-4 my-2 space-y-1 text-on-surface-variant text-[13.5px]"
              {...props}
            />
          ),
          ol: ({ ...props }) => (
            <ol
              className="list-decimal list-outside pl-4 my-2 space-y-1 text-on-surface-variant text-[13.5px]"
              {...props}
            />
          ),
          li: ({ ...props }) => <li className="leading-relaxed" {...props} />,
          blockquote: ({ ...props }) => (
            <blockquote
              className="pl-3 py-1 my-2 border-l-2 border-primary/60 text-on-surface-variant italic"
              {...props}
            />
          ),
          hr: ({ ...props }) => <hr className="my-4 border-outline-variant" {...props} />,
          a: ({ href, children, ...props }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-tertiary underline underline-offset-2 transition inline-flex items-center gap-1"
              {...props}
            >
              <span>{children}</span>
              <ExternalLink className="w-3 h-3 inline-block shrink-0 opacity-80" />
            </a>
          ),
          table: ({ ...props }) => (
            <div className="overflow-x-auto my-3 border border-outline-variant rounded-[12px] bg-surface-container-low">
              <table className="min-w-full divide-y divide-outline-variant text-left text-xs" {...props} />
            </div>
          ),
          thead: ({ ...props }) => (
            <thead className="bg-surface-container text-on-surface font-semibold" {...props} />
          ),
          tbody: ({ ...props }) => (
            <tbody className="divide-y divide-outline-variant text-on-surface-variant" {...props} />
          ),
          th: ({ ...props }) => (
            <th className="px-3 py-2 font-semibold text-on-surface" {...props} />
          ),
          td: ({ ...props }) => (
            <td className="px-3 py-2 align-top text-on-surface-variant" {...props} />
          ),
          code: ({ className: codeClass, children, ...props }: any) => {
            const isBlock =
              Boolean(codeClass) || (typeof children === 'string' && children.includes('\n'));
            if (isBlock) {
              return (
                <pre className="p-3 rounded-[12px] bg-surface border border-outline-variant text-on-surface-variant font-mono text-xs overflow-x-auto my-2">
                  <code {...props}>{children}</code>
                </pre>
              );
            }
            return (
              <code
                className="px-1.5 py-0.5 rounded bg-surface-container-high text-primary font-mono text-xs"
                {...props}
              >
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
