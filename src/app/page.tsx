import Image from "next/image";
import Link from "next/link";

/**
 * Next.js 教学项目首页
 * 包含所有核心概念的导航和简介
 */
export default function Home() {
  // 教学模块数据
  const modules = [
    {
      id: "basics",
      title: "基础概念",
      description: "了解 Next.js 的核心原理和基本概念",
      icon: "🌱",
      color: "bg-green-100 text-green-800",
    },
    {
      id: "routing",
      title: "路由系统",
      description: "掌握 App Router 和文件系统路由",
      icon: "🧭",
      color: "bg-blue-100 text-blue-800",
    },
    {
      id: "data-fetching",
      title: "数据获取",
      description: "学习各种数据获取方式和最佳实践",
      icon: "📊",
      color: "bg-purple-100 text-purple-800",
    },
    {
      id: "ssr",
      title: "服务端渲染",
      description: "深入理解 SSR、SSG 和 ISR",
      icon: "⚡",
      color: "bg-yellow-100 text-yellow-800",
    },
    {
      id: "client-components",
      title: "客户端组件",
      description: "学习客户端组件的使用和优化",
      icon: "🖥️",
      color: "bg-red-100 text-red-800",
    },
    {
      id: "styling",
      title: "样式方案",
      description: "探索 Next.js 中的样式解决方案",
      icon: "🎨",
      color: "bg-pink-100 text-pink-800",
    },
    {
      id: "optimization",
      title: "性能优化",
      description: "掌握 Next.js 性能优化技巧",
      icon: "🚀",
      color: "bg-indigo-100 text-indigo-800",
    },
    {
      id: "deployment",
      title: "部署指南",
      description: "学习如何部署 Next.js 应用",
      icon: "📦",
      color: "bg-gray-100 text-gray-800",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-black">
      <div className="container mx-auto px-4 py-12">
        {/* 头部 */}
        <header className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Image
              src="/next.svg"
              alt="Next.js Logo"
              width={120}
              height={24}
              className="dark:invert"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Next.js 入门教程
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            帮助新人快速掌握 Next.js 核心概念和开发技巧
          </p>
        </header>

        {/* Demo 导航 */}
        <div className="text-center mb-12">
          <Link
            href="/demos"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
          >
            <span className="mr-2">🎯</span>
            查看示例代码
          </Link>
          <p className="mt-3 text-gray-600 dark:text-gray-400">
            运行和测试 Next.js 的各种示例代码
          </p>
        </div>

        {/* 教学模块导航 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module) => (
            <Link
              key={module.id}
              href={`/modules/${module.id}`}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700">
                <div
                  className={`inline-flex items-center justify-center p-3 rounded-full ${module.color} mb-4 group-hover:scale-110 transition-transform`}
                >
                  <span className="text-2xl">{module.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {module.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {module.description}
                </p>
                <div className="mt-4 text-sm font-medium text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  开始学习 →
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* 底部信息 */}
        <footer className="mt-16 text-center text-gray-500 dark:text-gray-400">
          <p>Next.js 教学项目 | 帮助开发者快速入门</p>
        </footer>
      </div>
    </div>
  );
}
