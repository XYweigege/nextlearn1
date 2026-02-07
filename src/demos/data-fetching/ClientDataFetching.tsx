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
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-3/4"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-1/2"></div>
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

      <div className="mt-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded">
        <h3 className="font-medium text-purple-800 dark:text-purple-300 mb-2">
          客户端数据获取特点：
        </h3>
        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
          <li>使用useEffect钩子在组件挂载后获取数据</li>
          <li>数据获取在浏览器中完成，可能会有加载状态</li>
          <li>适合需要用户交互后获取的数据</li>
          <li>可以使用SWR或React Query等库进行优化</li>
        </ul>
      </div>
    </div>
  );
}
