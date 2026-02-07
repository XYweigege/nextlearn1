import Link from "next/link";

/**
 * Next.js 数据获取教学页面
 * 包含各种数据获取方式和最佳实践的详细说明
 */
export default function DataFetchingPage() {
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
            Next.js 数据获取
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            学习各种数据获取方式和最佳实践
          </p>
        </header>

        {/* 数据获取方式概述 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            数据获取方式
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-purple-800 dark:text-purple-300 mb-3">
                服务端数据获取
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                在服务端获取数据，适用于需要 SEO 的页面和初始数据加载。
              </p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-blue-800 dark:text-blue-300 mb-3">
                客户端数据获取
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                在浏览器中获取数据，适用于用户交互和动态内容。
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-green-800 dark:text-green-300 mb-3">
                静态生成
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                在构建时获取数据，适用于静态内容和频繁访问的页面。
              </p>
            </div>
          </div>
        </section>

        {/* App Router 数据获取 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            App Router 数据获取
          </h2>
          <div className="space-y-8">
            {/* 服务端组件数据获取 */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                服务端组件数据获取
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                在服务端组件中，可以直接使用 async/await 语法获取数据。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// 服务端组件数据获取示例
export default async function BlogPage() {
  // 直接在组件中获取数据
  const posts = await fetch('https://api.example.com/posts').then(res => res.json());
  
  return (
    <div>
      <h1>Blog Posts</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            {/* 客户端组件数据获取 */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                客户端组件数据获取
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                在客户端组件中，使用 useEffect 或第三方库（如 SWR、React
                Query）获取数据。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// 客户端组件数据获取示例
'use client';

import { useState, useEffect } from 'react';

export default function ClientDataPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('https://api.example.com/data');
        if (!res.ok) throw new Error('Failed to fetch');
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    
    fetchData();
  }, []);
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  
  return (
    <div>
      <h1>Client Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            {/* 数据获取库 */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                使用数据获取库
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                推荐使用 SWR 或 React Query 来管理客户端数据获取和缓存。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// 使用 SWR 获取数据
'use client';

import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(res => res.json());

export default function SWRDataPage() {
  const { data, error, isLoading } = useSWR('https://api.example.com/data', fetcher);
  
  if (error) return <p>Error: {error.message}</p>;
  if (isLoading) return <p>Loading...</p>;
  
  return (
    <div>
      <h1>SWR Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 传统数据获取方法 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            传统数据获取方法
          </h2>
          <div className="space-y-8">
            {/* getStaticProps */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                getStaticProps
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                在构建时获取数据，生成静态页面，适用于内容不经常变化的页面。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// 使用 getStaticProps（Pages Router）
export async function getStaticProps() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();
  
  return {
    props: {
      posts,
    },
    // 可选：设置重验证时间
    revalidate: 60, // 60秒
  };
}

export default function BlogPage({ posts }) {
  return (
    <div>
      <h1>Blog Posts</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            {/* getServerSideProps */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                getServerSideProps
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                在每次请求时获取数据，适用于需要实时数据的页面。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// 使用 getServerSideProps（Pages Router）
export async function getServerSideProps(context) {
  const { params, req, res } = context;
  
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();
  
  return {
    props: {
      data,
    },
  };
}

export default function DynamicPage({ data }) {
  return (
    <div>
      <h1>Dynamic Data</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            {/* getStaticPaths */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                getStaticPaths
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                为动态路由生成静态路径，与 getStaticProps 配合使用。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// 使用 getStaticPaths（Pages Router）
export async function getStaticPaths() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();
  
  const paths = posts.map(post => ({
    params: { id: post.id.toString() },
  }));
  
  return {
    paths,
    fallback: false, // 可选：'blocking' 或 true
  };
}

export async function getStaticProps({ params }) {
  const res = await fetch('https://api.example.com/posts/' + params.id);
  const post = await res.json();
  
  return {
    props: {
      post,
    },
  };
}

export default function PostPage({ post }) {
  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 数据获取最佳实践 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            最佳实践
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-blue-800 dark:text-blue-300 mb-3">
                服务端数据获取
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>使用服务端组件获取初始数据</li>
                <li>避免在服务端组件中使用客户端状态</li>
                <li>合理使用缓存策略</li>
                <li>处理数据获取错误</li>
                <li>优化数据获取性能</li>
              </ul>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-green-800 dark:text-green-300 mb-3">
                客户端数据获取
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>使用 SWR 或 React Query 管理数据</li>
                <li>实现加载状态和错误处理</li>
                <li>合理设置缓存策略</li>
                <li>避免不必要的数据重获取</li>
                <li>优化用户体验</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 数据获取示例 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            完整示例
          </h2>
          <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
              博客文章列表（服务端数据获取）
            </h3>
            <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
              {`// src/app/blog/page.tsx

/**
 * 博客文章列表页面
 * 使用服务端数据获取
 */
export default async function BlogPage() {
  // 在服务端获取博客文章
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await res.json();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Blog Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <div key={post.id} className="border p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-600 mb-4">{post.body}</p>
            <a href={"/blog/" + post.id} className="text-blue-600 hover:underline">
              Read more
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}`}
            </pre>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg mt-8">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
              博客文章详情（动态路由 + 数据获取）
            </h3>
            <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
              {`// src/app/blog/[id]/page.tsx
import { notFound } from 'next/navigation';

/**
 * 博客文章详情页面
 * 使用动态路由和服务端数据获取
 */
export default async function PostPage({ params }: { params: { id: string } }) {
  try {
    // 在服务端获取单个博客文章
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/' + params.id);
    
    if (!res.ok) {
      throw new Error('Post not found');
    }
    
    const post = await res.json();

    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <p className="text-gray-600 mb-8">{post.body}</p>
        <a href="/blog" className="text-blue-600 hover:underline">
          ← Back to blog
        </a>
      </div>
    );
  } catch (error) {
    // 处理错误，返回 404 页面
    notFound();
  }
}`}
            </pre>
          </div>
        </section>

        {/* 下一步指南 */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            下一步
          </h2>
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 p-6 rounded-lg">
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              现在你已经掌握了 Next.js 的数据获取方法，接下来可以学习：
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/modules/ssr"
                className="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                学习服务端渲染
              </Link>
              <Link
                href="/modules/client-components"
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                学习客户端组件
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
