'use client';

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

/**
 * 代码块组件
 * 使用 react-syntax-highlighter 实现代码高亮
 * 
 * @param props 组件属性
 * @param props.code 代码内容
 * @param props.language 代码语言
 * @param props.showLineNumbers 是否显示行号
 */
interface CodeBlockProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
}

export default function CodeBlock({
  code,
  language = 'typescript',
  showLineNumbers = true,
}: CodeBlockProps) {
  return (
    <div className="relative w-full">
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        showLineNumbers={showLineNumbers}
        customStyle={{
          margin: 0,
          borderRadius: '0.375rem',
          fontSize: '0.875rem',
          lineHeight: '1.5',
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
