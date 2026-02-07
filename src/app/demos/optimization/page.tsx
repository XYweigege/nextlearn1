import CodeSplitting from '@/demos/optimization/CodeSplitting';
import ImageOptimization from '@/demos/optimization/ImageOptimization';

/**
 * 优化技巧 Demo 页面
 * 展示 Next.js 的性能优化技巧
 */
export default function OptimizationDemoPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 页面头部 */}
      <header className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 flex items-center">
            <span className="mr-3">🚀</span>
            优化技巧示例
          </h1>
          <p className="text-xl text-indigo-100 max-w-2xl">
            学习 Next.js 的性能优化技巧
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
              这个页面展示了 Next.js 的性能优化技巧示例，包括：
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
              <li>代码分割和动态导入</li>
              <li>图片优化和延迟加载</li>
              <li>性能监控和分析</li>
              <li>代码打包优化</li>
            </ul>
          </div>

          {/* 代码分割示例 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">代码分割示例</h2>
            <CodeSplitting />
          </div>

          {/* 图片优化示例 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">图片优化示例</h2>
            <ImageOptimization />
          </div>

          {/* 代码展示 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">组件代码</h2>
            <div className="p-4 bg-gray-900 rounded text-gray-300 text-sm font-mono overflow-x-auto">
              <pre>{`// 代码分割示例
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
    </div>
  );
}

// 图片优化示例
import Image from 'next/image';

/**
 * 优化技巧示例 - 图片优化
 * 展示如何使用Next.js的Image组件来优化图片加载
 */
export default function ImageOptimization() {
  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">图片优化示例</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        这是一个图片优化的示例，展示了如何使用Next.js的Image组件来优化图片加载。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* 示例1：基本使用 */}
        <div>
          <h3 className="text-lg font-medium mb-3">基本使用</h3>
          <div className="relative w-full h-64 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
            <Image
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20landscape%20mountain%20lake%20nature&image_size=landscape_16_9"
              alt="自然风景"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* 示例2：占位符 */}
        <div>
          <h3 className="text-lg font-medium mb-3">带占位符</h3>
          <div className="relative w-full h-64 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
            <Image
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20city%20skyline%20architecture&image_size=landscape_16_9"
              alt="城市天际线"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
            />
          </div>
        </div>
      </div>
    </div>
  );
}
`}</pre>
            </div>
          </div>
        </div>
      </main>

      {/* 页面底部 */}
      <footer className="bg-gray-100 dark:bg-gray-800 py-8 px-4 mt-12">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Next.js 教学项目 - 优化技巧示例
          </p>
        </div>
      </footer>
    </div>
  );
}
