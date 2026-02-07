import Counter from '@/demos/client-components/Counter';

/**
 * 客户端组件 Demo 页面
 * 展示 Next.js 的客户端组件和状态管理
 */
export default function ClientComponentsDemoPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 页面头部 */}
      <header className="bg-gradient-to-r from-red-600 to-rose-700 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 flex items-center">
            <span className="mr-3">🖱️</span>
            客户端组件示例
          </h1>
          <p className="text-xl text-red-100 max-w-2xl">
            学习 Next.js 的客户端组件和状态管理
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
              这个页面展示了 Next.js 的客户端组件示例，包括：
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
              <li>客户端组件的创建（'use client' 指令）</li>
              <li>useState 钩子进行状态管理</li>
              <li>事件处理和用户交互</li>
              <li>动态更新组件状态</li>
            </ul>
          </div>

          {/* 示例组件 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">计数器示例</h2>
            <Counter />
          </div>

          {/* 代码展示 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">组件代码</h2>
            <div className="p-4 bg-gray-900 rounded text-gray-300 text-sm font-mono overflow-x-auto">
              <pre>{`'use client';

import { useState } from 'react';

/**
 * 客户端组件示例 - 计数器
 * 展示如何在客户端组件中使用状态管理和事件处理
 */
export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const handleIncrement = () => {
    setCount(prevCount => prevCount + step);
  };

  const handleDecrement = () => {
    setCount(prevCount => prevCount - step);
  };

  const handleReset = () => {
    setCount(0);
  };

  const handleStepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStep = parseInt(e.target.value) || 1;
    setStep(newStep);
  };

  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">计数器示例</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        这是一个客户端组件，展示了如何使用useState钩子进行状态管理和事件处理。
      </p>

      <div className="mb-6 text-center">
        <h3 className="text-4xl font-bold mb-4 text-blue-600 dark:text-blue-400">
          {count}
        </h3>
        <div className="flex justify-center gap-4">
          <button
            onClick={handleDecrement}
            className="px-6 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded hover:bg-red-200 dark:hover:bg-red-900/40 transition-colors"
          >
            - {step}
          </button>
          <button
            onClick={handleIncrement}
            className="px-6 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded hover:bg-green-200 dark:hover:bg-green-900/40 transition-colors"
          >
            + {step}
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            重置
          </button>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          步长：
        </label>
        <input
          type="number"
          min="1"
          value={step}
          onChange={handleStepChange}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
      </div>

      <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded">
        <h3 className="font-medium text-yellow-800 dark:text-yellow-300 mb-2">
          客户端组件特点：
        </h3>
        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
          <li>使用 'use client' 指令标记为客户端组件</li>
          <li>可以使用 useState 等React Hooks</li>
          <li>可以处理用户交互事件</li>
          <li>在浏览器中运行，有权访问浏览器API</li>
        </ul>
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
            Next.js 教学项目 - 客户端组件示例
          </p>
        </div>
      </footer>
    </div>
  );
}
