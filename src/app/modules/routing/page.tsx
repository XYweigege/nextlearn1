import Link from "next/link";

/**
 * Next.js 路由系统教学页面
 * 包含 App Router、文件系统路由、动态路由等核心概念的详细说明
 */
export default function RoutingPage() {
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
            Next.js 路由系统
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            掌握 App Router 和文件系统路由
          </p>
        </header>

        {/* App Router 介绍 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            App Router
          </h2>
          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-medium text-blue-800 dark:text-blue-300 mb-3">
              什么是 App Router？
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              App Router 是 Next.js 13+ 引入的新路由系统，基于文件系统路由，提供了更现代化的路由解决方案。
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
              <li>基于文件系统的路由结构</li>
              <li>支持嵌套布局和页面</li>
              <li>内置路由分组和加载状态</li>
              <li>支持并行路由和拦截器</li>
              <li>集成了服务端组件</li>
            </ul>
          </div>

          {/* 路由结构示例 */}
          <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
              路由结构示例
            </h3>
            <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`src/app/
├── layout.tsx        # 根布局
├── page.tsx          # 首页
├── about/
│   └── page.tsx      # 关于页面
├── blog/
│   ├── layout.tsx    # 博客布局
│   ├── page.tsx      # 博客列表
│   └── [slug]/       # 动态路由
│       └── page.tsx  # 博客详情
└── dashboard/
    ├── layout.tsx    # 仪表盘布局
    └── page.tsx      # 仪表盘页面`}
            </pre>
          </div>
        </section>

        {/* 路由类型 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            路由类型
          </h2>
          <div className="space-y-8">
            {/* 静态路由 */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                静态路由
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                静态路由是固定路径的路由，对应文件系统中的固定目录结构。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg mb-4">
                <code className="text-sm text-gray-800 dark:text-gray-200">
                  src/app/about/page.tsx → /about
                </code>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`// src/app/about/page.tsx
export default function AboutPage() {
  return (
    <div>
      <h1>About Page</h1>
      <p>This is the about page</p>
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            {/* 动态路由 */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                动态路由
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                动态路由使用方括号 [] 表示，可以匹配不同的路径参数。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg mb-4">
                <code className="text-sm text-gray-800 dark:text-gray-200">
                  src/app/blog/[slug]/page.tsx → /blog/post-1, /blog/post-2
                </code>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`// src/app/blog/[slug]/page.tsx
import { params } from "next/navigation";

export default function BlogPostPage() {
  const { slug } = params();
  
  return (
    <div>
      <h1>Blog Post: {slug}</h1>
      <p>This is the blog post with slug: {slug}</p>
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            {/* 路由分组 */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                路由分组
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                路由分组使用括号 () 表示，可以组织路由结构而不影响 URL 路径。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg mb-4">
                <code className="text-sm text-gray-800 dark:text-gray-200">
                  src/app/(auth)/login/page.tsx → /login
                </code>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`// 路由分组结构示例
src/app/
├── (auth)/          # 认证相关路由分组
│   ├── login/
│   │   └── page.tsx  # /login
│   └── register/
│       └── page.tsx  # /register
├── (public)/         # 公共路由分组
│   ├── about/
│   │   └── page.tsx  # /about
│   └── contact/
│       └── page.tsx  # /contact
└── page.tsx          # 首页`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 路由导航 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            路由导航
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Link 组件 */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                Link 组件
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Link 组件用于客户端导航，支持预加载和优化。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`// 使用 Link 组件
import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/blog">Blog</Link>
    </nav>
  );
}`}
                </pre>
              </div>
            </div>

            {/* useRouter 钩子 */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                useRouter 钩子
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                useRouter 钩子用于在客户端组件中进行编程式导航。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`// 使用 useRouter 钩子
'use client';

import { useRouter } from "next/navigation";

export default function NavigationButton() {
  const router = useRouter();
  
  const handleClick = () => {
    router.push("/dashboard");
  };
  
  return (
    <button onClick={handleClick}>
      Go to Dashboard
    </button>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 高级路由功能 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            高级路由功能
          </h2>
          <div className="space-y-6">
            <div className="p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20">
              <h3 className="font-medium text-green-800 dark:text-green-300">
                加载状态
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                可以创建 loading.tsx 文件来显示路由加载状态。
              </p>
            </div>

            <div className="p-4 border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20">
              <h3 className="font-medium text-purple-800 dark:text-purple-300">
                错误处理
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                可以创建 error.tsx 文件来处理路由错误。
              </p>
            </div>

            <div className="p-4 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20">
              <h3 className="font-medium text-yellow-800 dark:text-yellow-300">
                并行路由
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                使用 @folder 语法创建并行路由，用于实现标签页、模态框等功能。
              </p>
            </div>

            <div className="p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20">
              <h3 className="font-medium text-red-800 dark:text-red-300">
                拦截器
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                使用 middleware.ts 文件创建路由拦截器，用于认证、重定向等。
              </p>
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
              现在你已经掌握了 Next.js 的路由系统，接下来可以学习：
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/modules/data-fetching"
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                学习数据获取
              </Link>
              <Link
                href="/modules/ssr"
                className="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                学习服务端渲染
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
