/**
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
}
