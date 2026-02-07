import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";

/**
 * Next.js 基础概念介绍页面
 * 包含核心概念、特性和项目结构的详细说明
 */
export default function BasicsPage() {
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
            Next.js 基础概念
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            了解 Next.js 的核心原理和基本概念
          </p>
        </header>

        {/* 核心概念部分 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            核心概念
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-blue-800 dark:text-blue-300 mb-3">
                什么是 Next.js？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Next.js 是一个基于 React 的前端框架，用于构建现代化的 Web
                应用。它由 Vercel 公司维护，提供了许多开箱即用的功能。
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>服务端渲染 (SSR)</li>
                <li>静态站点生成 (SSG)</li>
                <li>增量静态再生 (ISR)</li>
                <li>文件系统路由</li>
                <li>API 路由</li>
              </ul>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-green-800 dark:text-green-300 mb-3">
                为什么选择 Next.js？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Next.js 提供了许多优势，使其成为构建现代 Web 应用的理想选择：
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>优秀的性能和 SEO</li>
                <li>简化的开发体验</li>
                <li>内置的路由系统</li>
                <li>灵活的数据获取方式</li>
                <li>强大的生态系统</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 项目结构部分 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            项目结构
          </h2>
          <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
            <CodeBlock
              code={`├── public/           # 静态资源目录
├── src/             # 源代码目录
│   ├── app/         # App Router 目录
│   │   ├── layout.tsx  # 根布局组件
│   │   ├── page.tsx    # 首页
│   │   └── globals.css # 全局样式
│   └── components/  # 组件目录（可选）
├── next.config.ts   # Next.js 配置文件
├── package.json     # 项目依赖配置
├── tsconfig.json    # TypeScript 配置
└── tailwind.config.js # Tailwind CSS 配置`}
              language="bash"
            />
          </div>

          <div className="mt-8 space-y-4">
            <div className="p-4 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20">
              <h3 className="font-medium text-blue-800 dark:text-blue-300">
                app/ 目录
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                使用 App Router
                时的主要目录，包含页面和布局组件。文件系统路由基于此目录的结构。
              </p>
            </div>

            <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20">
              <h3 className="font-medium text-green-800 dark:text-green-300">
                public/ 目录
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                存放静态资源文件，如图片、字体等。这些文件可以通过根路径直接访问。
              </p>
            </div>

            <div className="p-4 border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20">
              <h3 className="font-medium text-purple-800 dark:text-purple-300">
                next.config.ts
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Next.js 的配置文件，可以自定义构建选项、路由规则等。
              </p>
            </div>
          </div>
        </section>

        {/* 基础示例部分 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            基础示例
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                简单页面组件
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <CodeBlock
                  code={`// src/app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to Next.js!</h1>
      <Link href="/about">About Page</Link>
    </div>
  );
}`}
                  language="typescript"
                />
              </div>
            </div>

            <div>
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                布局组件
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <CodeBlock
                  code={`// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js App",
  description: "Generated by Next.js",
};

export default function RootLayout({
  children,
}: { 
  children: React.ReactNode 
}) {
  return (
    <html lang="en">
      <body>
        <header>Header</header>
        <main>{children}</main>
        <footer>Footer</footer>
      </body>
    </html>
  );
}`}
                  language="typescript"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 下一步指南 */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            下一步
          </h2>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-lg">
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              现在你已经了解了 Next.js 的基础概念，接下来可以学习：
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/modules/routing"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                学习路由系统
              </Link>
              <Link
                href="/modules/data-fetching"
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                学习数据获取
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
