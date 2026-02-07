'use client';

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
}
