import type React from "react";

interface CodeBlockProps {
  children: string;
  language?: string;
}

export function CodeBlock({ children, language }: CodeBlockProps): React.ReactElement {
  return (
    <div className="overflow-x-auto rounded-xl bg-gray-900 p-4">
      <pre className="text-sm text-gray-100">
        <code data-language={language}>{children}</code>
      </pre>
    </div>
  );
}
