import Link from "next/link";

/**
 * Next.js 优化技巧教学页面
 * 包含性能优化、代码分割、图片优化等核心优化技巧的详细说明
 */
export default function OptimizationPage() {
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
            Next.js 性能优化
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            掌握 Next.js 性能优化技巧
          </p>
        </header>

        {/* 优化概述 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            优化策略概述
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-indigo-800 dark:text-indigo-300 mb-3">
                构建优化
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                优化构建过程和产出物
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>代码分割</li>
                <li>树摇优化</li>
                <li>压缩资源</li>
                <li>构建缓存</li>
                <li>依赖优化</li>
              </ul>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-green-800 dark:text-green-300 mb-3">
                运行时优化
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                优化应用运行时性能
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>图片优化</li>
                <li>静态资源缓存</li>
                <li>API 优化</li>
                <li>状态管理优化</li>
                <li>减少重渲染</li>
              </ul>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-blue-800 dark:text-blue-300 mb-3">
                用户体验优化
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                提升用户感知性能
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>骨架屏</li>
                <li>渐进式加载</li>
                <li>预加载</li>
                <li>即时反馈</li>
                <li>响应式设计</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 代码分割 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            代码分割
          </h2>
          <div className="space-y-8">
            <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-indigo-800 dark:text-indigo-300 mb-3">
                什么是代码分割？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                代码分割是将应用代码分成多个小块，只在需要时加载，从而减少初始加载时间。Next.js
                提供了多种代码分割方式。
              </p>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                动态导入
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                使用 React.lazy 和动态导入实现组件级别的代码分割。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// src/components/LazyComponent.tsx
'use client';

import { useState, Suspense } from 'react';

// 动态导入重型组件
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

/**
 * 懒加载组件示例
 * 展示如何使用动态导入实现代码分割
 */
export default function LazyComponentExample() {
  const [showHeavyComponent, setShowHeavyComponent] = useState(false);

  const handleLoadComponent = () => {
    setShowHeavyComponent(true);
  };

  return (
    <div className="p-4 border rounded-lg">
      <h3>Lazy Loading Example</h3>
      <p className="mb-4">
        Click the button below to load the heavy component.
      </p>
      
      {!showHeavyComponent ? (
        <button
          onClick={handleLoadComponent}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Load Heavy Component
        </button>
      ) : (
        <Suspense fallback={<div>Loading...</div>}>
          <HeavyComponent />
        </Suspense>
      )}
    </div>
  );
}

// src/components/HeavyComponent.tsx

/**
 * 重型组件
 * 模拟包含大量代码的组件
 */
export default function HeavyComponent() {
  // 模拟重型计算
  const heavyCalculation = () => {
    let result = 0;
    for (let i = 0; i < 100000000; i++) {
      result += i;
    }
    return result;
  };

  const result = heavyCalculation();

  return (
    <div className="p-4 bg-gray-100 rounded-lg mt-4">
      <h4>Heavy Component</h4>
      <p>This component contains heavy code that is only loaded when needed.</p>
      <p className="text-sm text-gray-500 mt-2">
        Calculation result: {result}
      </p>
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                Next.js 动态导入
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                使用 Next.js 提供的 dynamic 函数实现服务端安全的动态导入。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// src/components/DynamicComponent.tsx

import dynamic from 'next/dynamic';

// 使用 Next.js 的 dynamic 函数
const DynamicChart = dynamic(() => import('./Chart'), {
  ssr: false, // 禁用服务端渲染
  loading: () => <div>Loading Chart...</div>, // 加载状态
});

/**
 * 动态组件示例
 * 展示如何使用 Next.js 的 dynamic 函数
 */
export default function DynamicComponentExample() {
  return (
    <div className="p-4 border rounded-lg">
      <h3>Next.js Dynamic Import</h3>
      <p className="mb-4">
        This chart component is loaded dynamically.
      </p>
      <DynamicChart />
    </div>
  );
}

// src/components/Chart.tsx
'use client';

/**
 * 图表组件
 * 模拟依赖客户端 API 的组件
 */
export default function Chart() {
  // 这里可以使用 Chart.js 等客户端库
  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h4>Chart Component</h4>
      <p>This component is loaded dynamically and only runs on the client.</p>
      <div className="h-40 bg-blue-200 rounded flex items-center justify-center">
        <p>Chart goes here</p>
      </div>
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 图片优化 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            图片优化
          </h2>
          <div className="space-y-8">
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-green-800 dark:text-green-300 mb-3">
                为什么优化图片？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                图片通常是网站加载时间的主要因素。Next.js 提供了 Image
                组件来自动优化图片。
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>自动格式转换（WebP、AVIF）</li>
                <li>响应式图片尺寸</li>
                <li>懒加载</li>
                <li>预加载关键图片</li>
                <li>CDN 集成</li>
              </ul>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                Image 组件使用示例
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// src/components/ImageOptimization.tsx

import Image from 'next/image';

/**
 * 图片优化示例
 * 展示如何使用 Next.js Image 组件
 */
export default function ImageOptimizationExample() {
  return (
    <div className="p-4 border rounded-lg">
      <h3>Next.js Image Optimization</h3>
      
      {/* 基本用法 */}
      <div className="mb-8">
        <h4 className="font-medium mb-2">Basic Usage</h4>
        <div className="relative w-full h-64">
          <Image
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20landscape%20mountain%20lake%20sunset&image_size=landscape_16_9"
            alt="Mountain landscape"
            fill
            className="object-cover rounded"
          />
        </div>
      </div>
      
      {/* 响应式图片 */}
      <div className="mb-8">
        <h4 className="font-medium mb-2">Responsive Image</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative w-full h-48">
            <Image
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=city%20skyline%20modern%20architecture&image_size=landscape_16_9"
              alt="City skyline"
              fill
              className="object-cover rounded"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="relative w-full h-48">
            <Image
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=forest%20trees%20nature%20green&image_size=landscape_16_9"
              alt="Forest"
              fill
              className="object-cover rounded"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
      
      {/* 预加载图片 */}
      <div>
        <h4 className="font-medium mb-2">Priority Image</h4>
        <div className="relative w-full h-80">
          <Image
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sunrise%20ocean%20beach%20beautiful&image_size=landscape_16_9"
            alt="Sunrise over ocean"
            fill
            className="object-cover rounded"
            priority // 预加载关键图片
          />
        </div>
        <p className="text-sm text-gray-500 mt-2">
          This image is preloaded because it's marked as priority.
        </p>
      </div>
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 性能优化 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            性能优化技巧
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                构建优化
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-3">
                <li>
                  <span className="font-medium">分析构建大小：</span>
                  使用{" "}
                  <code className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">
                    npm run build -- --analyze
                  </code>{" "}
                  分析构建大小
                </li>
                <li>
                  <span className="font-medium">优化依赖：</span>
                  移除未使用的依赖，使用更小的替代库
                </li>
                <li>
                  <span className="font-medium">配置 SWC：</span>
                  利用 SWC 进行更快的构建
                </li>
                <li>
                  <span className="font-medium">使用 ESM：</span>
                  优先使用 ESM 模块
                </li>
                <li>
                  <span className="font-medium">构建缓存：</span>
                  启用构建缓存加速后续构建
                </li>
              </ul>
            </div>
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                运行时优化
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-3">
                <li>
                  <span className="font-medium">减少客户端 JavaScript：</span>
                  使用服务端组件减少客户端代码
                </li>
                <li>
                  <span className="font-medium">优化 CSS：</span>
                  使用 Tailwind CSS 的 JIT 模式减少 CSS 体积
                </li>
                <li>
                  <span className="font-medium">使用 HTTP/2：</span>
                  利用 HTTP/2 的多路复用
                </li>
                <li>
                  <span className="font-medium">缓存策略：</span>
                  合理设置缓存头
                </li>
                <li>
                  <span className="font-medium">服务器优化：</span>
                  选择合适的托管服务，启用边缘缓存
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 预加载和预获取 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            预加载和预获取
          </h2>
          <div className="space-y-8">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-blue-800 dark:text-blue-300 mb-3">
                什么是预加载？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                预加载是指在需要之前提前加载资源，以减少用户等待时间。Next.js
                提供了多种预加载机制。
              </p>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                预加载示例
              </h3>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// src/components/PreloadExample.tsx

import Link from 'next/link';
import { preload } from 'next/image';

/**
 * 预加载示例
 * 展示如何使用 Next.js 的预加载功能
 */
export default function PreloadExample() {
  // 预加载图片
  const preloadImage = () => {
    preload(
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=technology%20futuristic%20digital&image_size=landscape_16_9',
      {
        priority: true,
      }
    );
    console.log('Image preloaded');
  };

  return (
    <div className="p-4 border rounded-lg">
      <h3>Next.js Preloading</h3>
      
      {/* 预加载链接 */}
      <div className="mb-8">
        <h4 className="font-medium mb-2">Link Preloading</h4>
        <p className="mb-4">
          Next.js automatically preloads links that are in the viewport.
        </p>
        <div className="flex gap-4">
          <Link
            href="/modules/basics"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Go to Basics
          </Link>
          <Link
            href="/modules/routing"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Go to Routing
          </Link>
        </div>
      </div>
      
      {/* 手动预加载图片 */}
      <div>
        <h4 className="font-medium mb-2">Image Preloading</h4>
        <p className="mb-4">
          Click the button below to preload an image.
        </p>
        <button
          onClick={preloadImage}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Preload Image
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

        {/* 监控和分析 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            性能监控和分析
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                性能指标
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-3">
                <li>
                  <span className="font-medium">
                    FCP (First Contentful Paint)：
                  </span>
                  首次内容绘制时间
                </li>
                <li>
                  <span className="font-medium">
                    LCP (Largest Contentful Paint)：
                  </span>
                  最大内容绘制时间
                </li>
                <li>
                  <span className="font-medium">FID (First Input Delay)：</span>
                  首次输入延迟
                </li>
                <li>
                  <span className="font-medium">
                    CLS (Cumulative Layout Shift)：
                  </span>
                  累积布局偏移
                </li>
                <li>
                  <span className="font-medium">
                    TTI (Time to Interactive)：
                  </span>
                  可交互时间
                </li>
              </ul>
            </div>
            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                分析工具
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-3">
                <li>
                  <span className="font-medium">Next.js Analytics：</span>
                  Next.js 内置的分析工具
                </li>
                <li>
                  <span className="font-medium">
                    Google PageSpeed Insights：
                  </span>
                  分析网页性能
                </li>
                <li>
                  <span className="font-medium">Lighthouse：</span>
                  综合性能评估
                </li>
                <li>
                  <span className="font-medium">Chrome DevTools：</span>
                  实时性能分析
                </li>
                <li>
                  <span className="font-medium">WebPageTest：</span>
                  多位置性能测试
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 下一步指南 */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            下一步
          </h2>
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 p-6 rounded-lg">
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              现在你已经掌握了 Next.js 的性能优化技巧，接下来可以学习：
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/modules/deployment"
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                学习部署指南
              </Link>
              <Link
                href="/"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                返回首页
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
