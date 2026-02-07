import Link from "next/link";

/**
 * Next.js 客户端组件教学页面
 * 包含客户端组件的基本概念、创建方法、使用场景和优化技巧的详细说明
 */
export default function ClientComponentsPage() {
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
            Next.js 客户端组件
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            学习客户端组件的使用和优化
          </p>
        </header>

        {/* 客户端组件概述 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            客户端组件概述
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-red-800 dark:text-red-300 mb-3">
                什么是客户端组件？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                客户端组件是在浏览器中运行的 React 组件，它们可以使用浏览器 API、状态管理和用户交互等功能。在 Next.js 13+ 中，通过添加 'use client' 指令来创建客户端组件。
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>在浏览器中运行</li>
                <li>可以使用 useState、useEffect 等钩子</li>
                <li>可以访问浏览器 API</li>
                <li>支持用户交互</li>
                <li>适合动态内容</li>
              </ul>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-blue-800 dark:text-blue-300 mb-3">
                客户端组件 vs 服务端组件
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                    服务端组件
                  </h4>
                  <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                    <li>默认类型</li>
                    <li>在服务端运行</li>
                    <li>不能使用 useState 等钩子</li>
                    <li>适合数据获取</li>
                    <li>更好的性能和 SEO</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                    客户端组件
                  </h4>
                  <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                    <li>需要 'use client' 指令</li>
                    <li>在浏览器中运行</li>
                    <li>可以使用所有 React 功能</li>
                    <li>适合用户交互</li>
                    <li>支持状态管理</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 创建客户端组件 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            创建客户端组件
          </h2>
          <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
              基本语法
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              在文件顶部添加 'use client' 指令来创建客户端组件。
            </p>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`// src/components/ClientComponent.tsx
'use client';

import { useState } from 'react';

/**
 * 客户端组件示例
 * 展示如何创建和使用客户端组件
 */
export default function ClientComponent() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div className="p-4 border rounded-lg">
      <h3>Client Component</h3>
      <p>Count: {count}</p>
      <button 
        onClick={handleIncrement}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Increment
      </button>
    </div>
  );
}`}
              </pre>
            </div>
          </div>
        </section>

        {/* 客户端组件使用场景 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            使用场景
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                适合使用客户端组件的场景
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-3">
                <li>
                  <span className="font-medium">用户交互：</span>
                  如表单、按钮、下拉菜单等需要用户操作的组件
                </li>
                <li>
                  <span className="font-medium">状态管理：</span>
                  需要使用 useState、useReducer 等状态钩子的组件
                </li>
                <li>
                  <span className="font-medium">浏览器 API：</span>
                  需要访问 localStorage、sessionStorage、navigator 等浏览器 API 的组件
                </li>
                <li>
                  <span className="font-medium">第三方库：</span>
                  需要使用依赖浏览器环境的第三方库的组件
                </li>
                <li>
                  <span className="font-medium">动态内容：</span>
                  需要频繁更新的动态内容
                </li>
                <li>
                  <span className="font-medium">动画效果：</span>
                  需要使用 CSS-in-JS 或动画库的组件
                </li>
              </ul>
            </div>
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                不适合使用客户端组件的场景
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-3">
                <li>
                  <span className="font-medium">静态内容：</span>
                  内容不经常变化的页面或组件
                </li>
                <li>
                  <span className="font-medium">数据获取：</span>
                  初始数据获取应该在服务端组件中进行
                </li>
                <li>
                  <span className="font-medium">SEO 敏感内容：</span>
                  需要被搜索引擎索引的内容
                </li>
                <li>
                  <span className="font-medium">性能敏感页面：</span>
                  首屏加载性能要求高的页面
                </li>
                <li>
                  <span className="font-medium">大体积组件：</span>
                  包含大量逻辑或依赖的组件
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 客户端组件示例 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            客户端组件示例
          </h2>
          <div className="space-y-8">
            {/* 表单组件 */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                表单组件
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`// src/components/ContactForm.tsx
'use client';

import { useState } from 'react';

/**
 * 联系表单组件
 * 展示如何使用客户端组件处理表单
 */
export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 模拟表单提交
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Form submitted:', formData);
      setSubmitSuccess(true);
      // 重置表单
      setFormData({ name: '', email: '', message: '' });
      // 3秒后重置成功状态
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 border rounded-lg">
      <h4>Contact Form</h4>
      {submitSuccess && (
        <div className="mb-4 p-2 bg-green-100 text-green-800 rounded">
          Form submitted successfully!
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block mb-1">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <div>
          <label htmlFor="email" className="block mb-1">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <div>
          <label htmlFor="message" className="block mb-1">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            {/* 计数器组件 */}
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                计数器组件
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`// src/components/Counter.tsx
'use client';

import { useState, useEffect } from 'react';

/**
 * 计数器组件
 * 展示如何使用 useState 和 useEffect
 */
export default function Counter() {
  const [count, setCount] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  // 组件挂载时设置 isMounted 为 true
  useEffect(() => {
    setIsMounted(true);
    console.log('Counter component mounted');

    // 清理函数
    return () => {
      console.log('Counter component unmounted');
    };
  }, []);

  // 监听 count 变化
  useEffect(() => {
    if (isMounted) {
      console.log('Count changed:', count);
    }
  }, [count, isMounted]);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="p-4 border rounded-lg">
      <h4>Counter</h4>
      <p className="text-2xl font-bold mb-4">{count}</p>
      <div className="flex gap-2">
        <button
          onClick={handleDecrement}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Decrement
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-gray-600 text-white rounded"
        >
          Reset
        </button>
        <button
          onClick={handleIncrement}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Increment
        </button>
      </div>
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 客户端组件优化 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            客户端组件优化
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                性能优化技巧
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>
                  <span className="font-medium">最小化客户端组件：</span>
                  只在必要时使用客户端组件
                </li>
                <li>
                  <span className="font-medium">代码分割：</span>
                  使用动态导入分割大型组件
                </li>
                <li>
                  <span className="font-medium">避免不必要的重渲染：</span>
                  使用 React.memo、useMemo、useCallback
                </li>
                <li>
                  <span className="font-medium">优化状态管理：</span>
                  合理使用 useState，避免深层状态
                </li>
                <li>
                  <span className="font-medium">懒加载：</span>
                  延迟加载非关键组件
                </li>
                <li>
                  <span className="font-medium">减少依赖：</span>
                  移除未使用的依赖项
                </li>
              </ul>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                代码优化示例
              </h3>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`// 使用 React.memo 优化组件
'use client';

import { useState, useCallback, memo } from 'react';

// 子组件使用 memo 包装
const ExpensiveComponent = memo(({ data }: { data: number[] }) => {
  console.log('ExpensiveComponent rendered');
  // 模拟 expensive calculation
  const result = data.reduce((sum, item) => sum + item, 0);
  return <div>Result: {result}</div>;
});

// 父组件
export default function OptimizedComponent() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState([1, 2, 3, 4, 5]);

  // 使用 useCallback 缓存函数
  const handleIncrement = useCallback(() => {
    setCount(count + 1);
  }, [count]);

  return (
    <div>
      <button onClick={handleIncrement}>
        Increment: {count}
      </button>
      <ExpensiveComponent data={data} />
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 与服务端组件的交互 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            与服务端组件的交互
          </h2>
          <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
              服务端组件向客户端组件传递数据
            </h3>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`// src/app/page.tsx (服务端组件)

import ClientComponent from '@/components/ClientComponent';

/**
 * 首页（服务端组件）
 * 展示如何向客户端组件传递数据
 */
export default async function HomePage() {
  // 在服务端获取数据
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();

  return (
    <div>
      <h1>Home Page</h1>
      {/* 向客户端组件传递服务端获取的数据 */}
      <ClientComponent initialData={data} />
    </div>
  );
}

// src/components/ClientComponent.tsx (客户端组件)
'use client';

import { useState } from 'react';

/**
 * 客户端组件
 * 接收服务端传递的数据并进行交互
 */
export default function ClientComponent({ initialData }: { initialData: any }) {
  const [data, setData] = useState(initialData);
  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    // 这里可以添加保存逻辑
    setIsEditing(false);
  };

  return (
    <div className="p-4 border rounded-lg">
      <h3>Client Component</h3>
      {isEditing ? (
        <div>
          <input
            type="text"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            className="px-3 py-2 border rounded"
          />
          <button
            onClick={handleSave}
            className="ml-2 px-4 py-2 bg-green-600 text-white rounded"
          >
            Save
          </button>
        </div>
      ) : (
        <div>
          <p>Name: {data.name}</p>
          <p>Description: {data.description}</p>
          <button
            onClick={handleEdit}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Edit
          </button>
        </div>
      )}
    </div>
  );
}`}
              </pre>
            </div>
          </div>
        </section>

        {/* 下一步指南 */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            下一步
          </h2>
          <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 p-6 rounded-lg">
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              现在你已经掌握了客户端组件的使用和优化，接下来可以学习：
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/modules/styling"
                className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
              >
                学习样式方案
              </Link>
              <Link
                href="/modules/optimization"
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                学习性能优化
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
