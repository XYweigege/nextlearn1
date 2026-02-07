import DeploymentConfigs from "@/demos/deployment/DeploymentConfigs";

/**
 * 部署指南 Demo 页面
 * 展示 Next.js 的部署配置
 */
export default function DeploymentDemoPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 页面头部 */}
      <header className="bg-gradient-to-r from-teal-600 to-green-700 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 flex items-center">
            <span className="mr-3">🌐</span>
            部署配置示例
          </h1>
          <p className="text-xl text-teal-100 max-w-2xl">
            学习 Next.js 的部署配置和不同平台的部署方法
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
              这个页面展示了 Next.js 的部署配置示例，包括：
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
              <li>Vercel 部署配置</li>
              <li>Netlify 部署配置</li>
              <li>GitHub Actions 部署配置</li>
              <li>环境变量配置</li>
            </ul>
          </div>

          {/* 示例组件 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">部署配置示例</h2>
            <DeploymentConfigs />
          </div>

          {/* 代码展示 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">配置文件代码</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              查看完整的部署配置文件示例，请参考项目中的相关文件。
            </p>
          </div>
        </div>
      </main>

      {/* 页面底部 */}
      <footer className="bg-gray-100 dark:bg-gray-800 py-8 px-4 mt-12">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Next.js 教学项目 - 部署配置示例
          </p>
        </div>
      </footer>
    </div>
  );
}
