import Link from 'next/link';

/**
 * Demo 索引页面
 * 展示所有示例代码的导航
 */
export default function DemosPage() {
  const demos = [
    {
      id: 'basics',
      title: '基础概念',
      description: 'Next.js 基础组件和项目结构示例',
      icon: '📚',
      color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
    },
    {
      id: 'routing',
      title: '路由系统',
      description: '动态路由和路由导航示例',
      icon: '🧭',
      color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
    },
    {
      id: 'data-fetching',
      title: '数据获取',
      description: '服务端和客户端数据获取示例',
      icon: '📡',
      color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400'
    },
    {
      id: 'ssr',
      title: '服务端渲染',
      description: 'SSR、SSG 和 ISR 示例',
      icon: '⚡',
      color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
    },
    {
      id: 'client-components',
      title: '客户端组件',
      description: '状态管理和事件处理示例',
      icon: '🖱️',
      color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
    },
    {
      id: 'styling',
      title: '样式方案',
      description: 'Tailwind CSS 样式示例',
      icon: '🎨',
      color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400'
    },
    {
      id: 'optimization',
      title: '优化技巧',
      description: '代码分割和图片优化示例',
      icon: '🚀',
      color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400'
    },
    {
      id: 'deployment',
      title: '部署指南',
      description: '不同平台的部署配置示例',
      icon: '🌐',
      color: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 页面头部 */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 flex items-center">
            <span className="mr-3">🎯</span>
            Next.js 示例代码
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            浏览和运行各种 Next.js 核心概念的示例代码，帮助你快速理解和掌握 Next.js。
          </p>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="container mx-auto max-w-4xl py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {demos.map((demo) => (
            <Link
              key={demo.id}
              href={`/demos/${demo.id}`}
              className="block p-6 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start">
                <div className={`p-3 rounded-full ${demo.color} mr-4`}>
                  <span className="text-2xl">{demo.icon}</span>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold mb-2">{demo.title}</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {demo.description}
                  </p>
                  <div className="flex items-center text-sm font-medium text-blue-600 dark:text-blue-400">
                    <span>查看示例</span>
                    <svg
                      className="ml-2 h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* 页面底部 */}
      <footer className="bg-gray-100 dark:bg-gray-800 py-8 px-4 mt-12">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Next.js 教学项目 - 示例代码库
          </p>
        </div>
      </footer>
    </div>
  );
}
