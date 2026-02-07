'use client';

import { useState } from 'react';

/**
 * 优化技巧示例 - 代码分割
 * 展示如何使用动态导入进行代码分割
 */
export default function CodeSplitting() {
  const [heavyComponent, setHeavyComponent] = useState<React.ReactNode>(null);
  const [loading, setLoading] = useState(false);

  // 动态导入重型组件
  const loadHeavyComponent = async () => {
    setLoading(true);
    try {
      // 模拟延迟，实际项目中这里会导入真实的重型组件
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 创建一个模拟的重型组件
      setHeavyComponent(
        <div className="p-4 border rounded bg-white dark:bg-gray-700 mt-4">
          <h3 className="font-medium mb-2">重型组件已加载</h3>
          <p className="text-gray-600 dark:text-gray-400">
            这是一个模拟的重型组件，展示了代码分割的效果。
            在实际项目中，这个组件可能包含复杂的图表、地图或其他大型库。
          </p>
          <div className="mt-4 space-y-2">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="p-2 bg-gray-100 dark:bg-gray-600 rounded">
                项目 {item}
              </div>
            ))}
          </div>
        </div>
      );
    } catch (error) {
      console.error('Failed to load heavy component:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">代码分割示例</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        这是一个代码分割的示例，展示了如何使用动态导入来减少初始加载时间。
      </p>

      <div className="mb-6">
        <button
          onClick={loadHeavyComponent}
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          {loading ? '加载中...' : '加载重型组件'}
        </button>
        
        {loading && (
          <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-700 rounded animate-pulse">
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded mb-2 w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded mb-2 w-1/2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/4"></div>
          </div>
        )}
        
        {heavyComponent}
      </div>

      <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded">
        <h3 className="font-medium text-green-800 dark:text-green-300 mb-2">
          代码分割特点：
        </h3>
        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
          <li>使用动态导入（import()）加载重型组件</li>
          <li>减少初始包大小，提高首屏加载速度</li>
          <li>按需加载，只在需要时加载相关代码</li>
          <li>支持代码分割的库：React.lazy、Suspense等</li>
        </ul>
      </div>
    </div>
  );
}
