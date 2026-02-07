import Link from "next/link";

/**
 * Next.js 样式方案教学页面
 * 包含 Tailwind CSS、CSS Modules、styled-jsx 等样式方案的详细说明
 */
export default function StylingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        {/* 页面头部 */}
        <header className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-4"
          >
            ← 返回首页
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Next.js 样式方案
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            探索 Next.js 中的样式解决方案
          </p>
        </header>

        {/* 样式方案概述 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            样式方案对比
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-pink-50 dark:bg-pink-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-pink-800 dark:text-pink-300 mb-3">
                Tailwind CSS
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                实用优先的 CSS 框架，使用 utility classes
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>快速开发</li>
                <li>响应式设计</li>
                <li>减少 CSS 文件大小</li>
                <li>易于维护</li>
                <li>需要学习类名</li>
              </ul>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-blue-800 dark:text-blue-300 mb-3">
                CSS Modules
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                局部作用域的 CSS，避免样式冲突
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>局部作用域</li>
                <li>传统 CSS 语法</li>
                <li>类型安全（TypeScript）</li>
                <li>易于迁移</li>
                <li>需要额外文件</li>
              </ul>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-green-800 dark:text-green-300 mb-3">
                styled-jsx
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                Next.js 内置的 CSS-in-JS 解决方案
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>组件级样式</li>
                <li>CSS-in-JS 语法</li>
                <li>自动作用域</li>
                <li>无需额外依赖</li>
                <li>运行时开销</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Tailwind CSS */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Tailwind CSS
          </h2>
          <div className="space-y-8">
            <div className="bg-pink-50 dark:bg-pink-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-pink-800 dark:text-pink-300 mb-3">
                什么是 Tailwind CSS？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Tailwind CSS 是一个实用优先的 CSS 框架，它提供了大量的 utility
                classes，让你可以直接在 HTML 中构建用户界面，而不需要编写传统的
                CSS。
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                Next.js 13+ 官方推荐使用 Tailwind CSS 作为默认的样式解决方案。
              </p>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                Tailwind CSS 示例
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// src/components/TailwindExample.tsx

/**
 * Tailwind CSS 使用示例
 * 展示如何使用 Tailwind 的 utility classes
 */
export default function TailwindExample() {
  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      {/* 卡片头部 */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white">Tailwind Card</h3>
      </div>
      
      {/* 卡片内容 */}
      <div className="p-6">
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          This is an example of a card styled with Tailwind CSS utility classes.
        </p>
        
        {/* 按钮组 */}
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Primary Button
          </button>
          <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
            Secondary Button
          </button>
        </div>
      </div>
      
      {/* 卡片底部 */}
      <div className="px-6 py-3 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500 dark:text-gray-400">Last updated: 2023-12-01</span>
          <span className="text-sm font-medium text-pink-600 dark:text-pink-400">Tailwind CSS v4</span>
        </div>
      </div>
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                Tailwind 配置
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class', // 支持深色模式
  theme: {
    extend: {
      colors: {
        primary: '#6366f1', // 自定义主色调
        secondary: '#ec4899', // 自定义次色调
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // 自定义字体
      },
    },
  },
  plugins: [],
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* CSS Modules */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            CSS Modules
          </h2>
          <div className="space-y-8">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-blue-800 dark:text-blue-300 mb-3">
                什么是 CSS Modules？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                CSS Modules 是一种 CSS
                文件格式，它允许你在组件中使用局部作用域的 CSS
                类名，避免全局样式冲突。在 Next.js 中，你只需要创建 .module.css
                文件即可使用。
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                CSS Modules 会自动为类名添加哈希值，确保它们在全局唯一。
              </p>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                CSS Modules 示例
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg mb-6">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`/* src/components/Card.module.css */

/* 卡片容器 */
.card {
  max-width: 400px;
  margin: 0 auto;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

/* 卡片头部 */
.header {
  background: linear-gradient(to right, #3b82f6, #6366f1);
  padding: 16px;
}

.header h3 {
  color: white;
  font-size: 1.25rem;
  font-weight: bold;
  margin: 0;
}

/* 卡片内容 */
.content {
  padding: 16px;
}

.content p {
  color: #374151;
  margin-bottom: 16px;
}

/* 按钮组 */
.buttonGroup {
  display: flex;
  gap: 12px;
}

/* 按钮样式 */
.primaryButton {
  padding: 8px 16px;
  background: #3b82f6;
  color: white;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.primaryButton:hover {
  background: #2563eb;
}

.secondaryButton {
  padding: 8px 16px;
  background: #e5e7eb;
  color: #374151;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.secondaryButton:hover {
  background: #d1d5db;
}

/* 卡片底部 */
.footer {
  padding: 12px 16px;
  background: #f9fafb;
  border-top: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footerText {
  font-size: 0.875rem;
  color: #6b7280;
}`}
                </pre>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// src/components/Card.tsx

import styles from './Card.module.css';

/**
 * CSS Modules 使用示例
 * 展示如何使用 CSS Modules 进行组件样式设计
 */
export default function Card() {
  return (
    <div className={styles.card}>
      {/* 卡片头部 */}
      <div className={styles.header}>
        <h3>CSS Modules Card</h3>
      </div>
      
      {/* 卡片内容 */}
      <div className={styles.content}>
        <p>
          This is an example of a card styled with CSS Modules.
        </p>
        
        {/* 按钮组 */}
        <div className={styles.buttonGroup}>
          <button className={styles.primaryButton}>
            Primary Button
          </button>
          <button className={styles.secondaryButton}>
            Secondary Button
          </button>
        </div>
      </div>
      
      {/* 卡片底部 */}
      <div className={styles.footer}>
        <span className={styles.footerText}>Last updated: 2023-12-01</span>
        <span className={styles.footerText}>CSS Modules</span>
      </div>
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* styled-jsx */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            styled-jsx
          </h2>
          <div className="space-y-8">
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-green-800 dark:text-green-300 mb-3">
                什么是 styled-jsx？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                styled-jsx 是 Next.js 内置的 CSS-in-JS 解决方案，它允许你在
                React 组件中直接编写
                CSS，并且会自动为样式添加作用域，避免全局冲突。
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                使用 styled-jsx，你可以在组件文件中使用 &lt;style jsx&gt;
                标签来编写样式。
              </p>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                styled-jsx 示例
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// src/components/StyledJSXExample.tsx

/**
 * styled-jsx 使用示例
 * 展示如何在组件中直接编写 CSS
 */
export default function StyledJSXExample() {
  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      {/* 卡片头部 */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white">Styled JSX Card</h3>
      </div>
      
      {/* 卡片内容 */}
      <div className="p-6">
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          This is an example of a card styled with styled-jsx.
        </p>
        
        {/* 按钮组 */}
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            Primary Button
          </button>
          <button className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
            Secondary Button
          </button>
        </div>
      </div>
      
      {/* 卡片底部 */}
      <div className="px-6 py-3 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500 dark:text-gray-400">Last updated: 2023-12-01</span>
          <span className="text-sm font-medium text-green-600 dark:text-green-400">styled-jsx</span>
        </div>
      </div>
    </div>
  );
}
`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 其他样式方案 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            其他样式方案
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                全局 CSS
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                在 Next.js 中，你可以在 app/globals.css
                文件中添加全局样式，这些样式会应用到整个应用。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`/* src/app/globals.css */

@tailwind base;
@tailwind components;
@tailwind utilities;

/* 全局样式 */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
}

/* 自定义工具类 */
@layer components {
  .btn {
    @apply px-4 py-2 rounded font-medium transition-colors;
  }
  
  .btn-primary {
    @apply bg-blue-600 text-white hover:bg-blue-700;
  }
  
  .btn-secondary {
    @apply bg-gray-200 text-gray-800 hover:bg-gray-300;
  }
}`}
                </pre>
              </div>
            </div>
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                第三方 CSS-in-JS 库
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                除了 styled-jsx，你还可以使用其他 CSS-in-JS 库，如
                styled-components、emotion 等。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// 使用 styled-components
import styled from 'styled-components';

// 创建样式化组件
const Button = styled.button(
  props => ({
    padding: '8px 16px',
    background: props.primary ? '#3b82f6' : '#e5e7eb',
    color: props.primary ? 'white' : '#374151',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  })
);

// 使用组件
export default function StyledComponentsExample() {
  return (
    <div>
      <Button primary>Primary Button</Button>
      <Button>Secondary Button</Button>
    </div>
  );
}
`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 样式方案选择指南 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            如何选择样式方案
          </h2>
          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-blue-200 dark:border-blue-800">
                  <th className="py-3 px-4 text-left text-blue-800 dark:text-blue-300">
                    项目类型
                  </th>
                  <th className="py-3 px-4 text-left text-blue-800 dark:text-blue-300">
                    推荐样式方案
                  </th>
                  <th className="py-3 px-4 text-left text-blue-800 dark:text-blue-300">
                    原因
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700 dark:text-gray-300">
                <tr className="border-b border-blue-200 dark:border-blue-800">
                  <td className="py-3 px-4">快速原型开发</td>
                  <td className="py-3 px-4">Tailwind CSS</td>
                  <td className="py-3 px-4">开发速度快，无需编写 CSS</td>
                </tr>
                <tr className="border-b border-blue-200 dark:border-blue-800">
                  <td className="py-3 px-4">大型应用</td>
                  <td className="py-3 px-4">Tailwind CSS 或 CSS Modules</td>
                  <td className="py-3 px-4">易于维护，样式隔离</td>
                </tr>
                <tr className="border-b border-blue-200 dark:border-blue-800">
                  <td className="py-3 px-4">组件库开发</td>
                  <td className="py-3 px-4">
                    CSS Modules 或 styled-components
                  </td>
                  <td className="py-3 px-4">样式隔离，易于定制</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">现有项目迁移</td>
                  <td className="py-3 px-4">CSS Modules</td>
                  <td className="py-3 px-4">与传统 CSS 语法接近，易于迁移</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 下一步指南 */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            下一步
          </h2>
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 p-6 rounded-lg">
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              现在你已经了解了 Next.js 的样式方案，接下来可以学习：
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/modules/optimization"
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                学习性能优化
              </Link>
              <Link
                href="/modules/deployment"
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                学习部署指南
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
