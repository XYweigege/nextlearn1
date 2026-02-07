import ServerDataFetching from '@/demos/data-fetching/ServerDataFetching';
import ClientDataFetching from '@/demos/data-fetching/ClientDataFetching';

/**
 * 数据获取 Demo 页面
 * 展示 Next.js 的数据获取方法
 */
export default function DataFetchingDemoPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 页面头部 */}
      <header className="bg-gradient-to-r from-purple-600 to-pink-700 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 flex items-center">
            <span className="mr-3">📡</span>
            数据获取示例
          </h1>
          <p className="text-xl text-purple-100 max-w-2xl">
            学习 Next.js 的服务端和客户端数据获取方法
          </p>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="container mx-auto max-w-4xl py-12 px-4">
        <div className="space-y-12">
          {/* 示例说明 */}
          <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-4">示例说明</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              这个页面展示了 Next.js 的数据获取示例，包括：
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
              <li>服务端数据获取（async/await）</li>
              <li>客户端数据获取（useEffect）</li>
              <li>数据获取的最佳实践</li>
              <li>错误处理和加载状态</li>
            </ul>
          </div>

          {/* 服务端数据获取示例 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">服务端数据获取</h2>
            <ServerDataFetching />
          </div>

          {/* 客户端数据获取示例 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">客户端数据获取</h2>
            <ClientDataFetching />
          </div>

          {/* 代码展示 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">组件代码</h2>
            <div className="p-4 bg-gray-900 rounded text-gray-300 text-sm font-mono overflow-x-auto">
              <pre>{`// 服务端数据获取示例
/**
 * 数据获取示例 - 服务端数据获取
 * 展示如何在服务端组件中获取数据
 */
export default async function ServerDataFetching() {
  // 在服务端获取数据
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
  const posts = await res.json();

  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">服务端数据获取</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        这是一个服务端组件，在服务端获取数据后直接渲染。
        数据获取在构建时或请求时在服务端完成，客户端直接接收渲染好的HTML。
      </p>

      {/* 数据展示 */}
      <div className="space-y-4">
        {posts.map((post: any) => (
          <div key={post.id} className="p-4 bg-white dark:bg-gray-700 rounded">
            <h3 className="text-lg font-medium mb-2">{post.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
              {post.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 客户端数据获取示例
'use client';

import { useState, useEffect } from 'react';

/**
 * 数据获取示例 - 客户端数据获取
 * 展示如何在客户端组件中获取数据
 */
export default function ClientDataFetching() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 使用 useEffect 在客户端获取数据
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        if (!res.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError('Error fetching data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
        <div className="animate-pulse">
          {/* 加载状态 */}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
        <p className="text-red-600 dark:text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">客户端数据获取</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        这是一个客户端组件，使用useEffect在客户端获取数据。
        数据获取在浏览器中完成，适合需要用户交互后获取数据的场景。
      </p>

      {/* 数据展示 */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="p-4 bg-white dark:bg-gray-700 rounded">
            <h3 className="text-lg font-medium mb-2">{post.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
              {post.body}
            </p>
          </div>
        ))}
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
            Next.js 教学项目 - 数据获取示例
          </p>
        </div>
      </footer>
    </div>
  );
}
