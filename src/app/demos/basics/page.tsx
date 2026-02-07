import HelloWorld from '@/demos/basics/HelloWorld';

/**
 * 基础概念 Demo 页面
 * 展示 Next.js 基础组件示例
 */
export default function BasicsDemoPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 页面头部 */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 flex items-center">
            <span className="mr-3">📚</span>
            基础概念示例
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            学习 Next.js 的基础组件和项目结构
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
              这个页面展示了 Next.js 的基础组件示例，包括：
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
              <li>组件的基本结构和语法</li>
              <li>JSX 语法的使用</li>
              <li>Tailwind CSS 的基本应用</li>
              <li>深色模式的支持</li>
            </ul>
          </div>

          {/* 示例组件 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Hello World 组件</h2>
            <HelloWorld />
          </div>

          {/* 代码展示 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">组件代码</h2>
            <div className="p-4 bg-gray-900 rounded text-gray-300 text-sm font-mono overflow-x-auto">
              <pre>{`/**
 * 基础概念示例 - Hello World组件
 * 展示Next.js组件的基本结构
 */
export default function HelloWorld() {
  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">Hello World!</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        这是一个基础的Next.js组件，展示了组件的基本结构和语法。
      </p>
      <div className="p-4 bg-white dark:bg-gray-700 rounded">
        <h3 className="font-medium mb-2">组件特点：</h3>
        <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 space-y-1">
          <li>使用ES6箭头函数定义组件</li>
          <li>返回JSX语法的UI结构</li>
          <li>使用Tailwind CSS进行样式设计</li>
          <li>支持深色模式</li>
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
            Next.js 教学项目 - 基础概念示例
          </p>
        </div>
      </footer>
    </div>
  );
}
