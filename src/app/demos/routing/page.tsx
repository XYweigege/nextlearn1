import DynamicRouteExample from '@/demos/routing/DynamicRouteExample';

/**
 * 路由系统 Demo 页面
 * 展示 Next.js 的路由系统示例
 */
export default function RoutingDemoPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 页面头部 */}
      <header className="bg-gradient-to-r from-green-600 to-emerald-700 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 flex items-center">
            <span className="mr-3">🧭</span>
            路由系统示例
          </h1>
          <p className="text-xl text-green-100 max-w-2xl">
            学习 Next.js 的路由系统，包括动态路由和路由导航
          </p>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="container mx-auto max-w-4xl py-12 px-4">
        <div className="space-y-8">
          {/* 示例说明 */}
          <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-4">示例说明</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              这个页面展示了 Next.js 的路由系统示例，包括：
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
              <li>动态路由的使用</li>
              <li>useParams 钩子获取路由参数</li>
              <li>useRouter 钩子进行路由导航</li>
              <li>路由参数的处理</li>
            </ul>
          </div>

          {/* 示例组件 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">动态路由示例</h2>
            <DynamicRouteExample />
          </div>

          {/* 代码展示 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">组件代码</h2>
            <div className="p-4 bg-gray-900 rounded text-gray-300 text-sm font-mono overflow-x-auto">
              <pre>{`'use client';

import { useParams, useRouter } from 'next/navigation';

/**
 * 路由系统示例 - 动态路由组件
 * 展示如何使用动态路由和路由导航
 */
export default function DynamicRouteExample() {
  const router = useRouter();
  const params = useParams();
  const postId = params.id as string;

  const handleGoBack = () => {
    router.back();
  };

  const handleNavigateToHome = () => {
    router.push('/');
  };

  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">动态路由示例</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        这是一个动态路由页面，当前显示的是 ID 为 <strong>{postId}</strong> 的内容。
      </p>
      
      <div className="p-4 bg-white dark:bg-gray-700 rounded mb-6">
        <h3 className="font-medium mb-2">动态路由特点：</h3>
        <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 space-y-1">
          <li>使用方括号 [] 定义动态路由参数</li>
          <li>通过 useParams() 获取路由参数</li>
          <li>支持嵌套动态路由</li>
          <li>可以与静态路由结合使用</li>
        </ul>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleGoBack}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          返回上一页
        </button>
        <button
          onClick={handleNavigateToHome}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          返回首页
        </button>
      </div>
    </div>
  );
}`}</pre>
            </div>
          </div>
        </div>
      </main>

      {/* 页面底部 */}
      <footer className="bg-gray-100 dark:bg-gray-800 py-8 px-4 mt-12">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Next.js 教学项目 - 路由系统示例
          </p>
        </div>
      </footer>
    </div>
  );
}
