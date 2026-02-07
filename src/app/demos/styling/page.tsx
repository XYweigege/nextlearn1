import TailwindExample from '@/demos/styling/TailwindExample';

/**
 * 样式方案 Demo 页面
 * 展示 Next.js 的样式方案
 */
export default function StylingDemoPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 页面头部 */}
      <header className="bg-gradient-to-r from-pink-600 to-red-700 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 flex items-center">
            <span className="mr-3">🎨</span>
            样式方案示例
          </h1>
          <p className="text-xl text-pink-100 max-w-2xl">
            学习 Next.js 的样式方案，包括 Tailwind CSS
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
              这个页面展示了 Next.js 的样式方案示例，包括：
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
              <li>Tailwind CSS 的使用</li>
              <li>响应式设计</li>
              <li>深色模式</li>
              <li>渐变和阴影效果</li>
            </ul>
          </div>

          {/* 示例组件 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Tailwind CSS 示例</h2>
            <TailwindExample />
          </div>

          {/* 代码展示 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">组件代码</h2>
            <div className="p-4 bg-gray-900 rounded text-gray-300 text-sm font-mono overflow-x-auto">
              <pre>{`/**
 * 样式方案示例 - Tailwind CSS
 * 展示如何使用Tailwind CSS进行样式设计
 */
export default function TailwindExample() {
  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">Tailwind CSS示例</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        这是一个使用Tailwind CSS进行样式设计的示例，展示了Tailwind的各种工具类。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* 卡片1 */}
        <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
            <h3 className="text-xl font-bold text-white">信息卡片</h3>
          </div>
          <div className="p-6">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              这是一个使用Tailwind CSS设计的信息卡片，展示了背景渐变、阴影和布局。
            </p>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">
              了解更多
            </button>
          </div>
        </div>

        {/* 卡片2 */}
        <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
            <h3 className="text-xl font-bold text-white">功能卡片</h3>
          </div>
          <div className="p-6">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              这是另一个使用Tailwind CSS设计的功能卡片，展示了不同的颜色方案。
            </p>
            <button className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors">
              立即使用
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded">
        <h3 className="font-medium text-indigo-800 dark:text-indigo-300 mb-2">
          Tailwind CSS特点：
        </h3>
        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
          <li>使用工具类进行样式设计，无需编写CSS文件</li>
          <li>支持响应式设计，使用sm:、md:、lg:等前缀</li>
          <li>内置深色模式支持，使用dark:前缀</li>
          <li>高度可定制，可通过配置文件扩展</li>
          <li>自动代码分割，只包含使用的样式</li>
        </ul>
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
            Next.js 教学项目 - 样式方案示例
          </p>
        </div>
      </footer>
    </div>
  );
}
