import ServerSideRendering from '@/demos/ssr/ServerSideRendering';

/**
 * 服务端渲染 Demo 页面
 * 展示 Next.js 的 SSR、SSG 和 ISR
 */
export default function SSRDemoPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* 页面头部 */}
      <header className="bg-gradient-to-r from-yellow-600 to-orange-700 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 flex items-center">
            <span className="mr-3">⚡</span>
            服务端渲染示例
          </h1>
          <p className="text-xl text-yellow-100 max-w-2xl">
            学习 Next.js 的服务端渲染、静态站点生成和增量静态再生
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
              这个页面展示了 Next.js 的服务端渲染示例，包括：
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
              <li>服务端渲染 (SSR)</li>
              <li>静态站点生成 (SSG)</li>
              <li>增量静态再生 (ISR)</li>
              <li>渲染策略的选择</li>
            </ul>
          </div>

          {/* 示例组件 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">服务端渲染示例</h2>
            <ServerSideRendering />
          </div>

          {/* 代码展示 */}
          <div>
            <h2 className="text-2xl font-bold mb-4">组件代码</h2>
            <div className="p-4 bg-gray-900 rounded text-gray-300 text-sm font-mono overflow-x-auto">
              <pre>{`/**
 * 服务端渲染示例
 * 展示SSR、SSG和ISR的基本概念
 */

// 模拟数据获取函数
async function fetchPosts() {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // 模拟数据
  return [
    {
      id: 1,
      title: 'Next.js 服务端渲染',
      content: '服务端渲染可以提高首屏加载速度和SEO',
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      title: '静态站点生成',
      content: '静态站点生成可以在构建时预渲染页面',
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      title: '增量静态再生',
      content: '增量静态再生可以在不重新构建整个站点的情况下更新页面',
      createdAt: new Date().toISOString()
    }
  ];
}

export default async function ServerSideRendering() {
  // 服务端获取数据
  const posts = await fetchPosts();
  const currentTime = new Date().toLocaleTimeString();

  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">服务端渲染示例</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        这是一个服务端渲染的页面，展示了SSR、SSG和ISR的基本概念。
        当前服务器时间：<strong>{currentTime}</strong>
      </p>

      <div className="space-y-6 mb-6">
        {posts.map((post) => (
          <div key={post.id} className="p-4 bg-white dark:bg-gray-700 rounded">
            <h3 className="text-lg font-medium mb-2">{post.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              {post.content}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              更新时间：{new Date(post.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* SSR 说明 */}
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded">
          <h3 className="font-medium text-blue-800 dark:text-blue-300 mb-2">
            SSR (服务端渲染)
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            在每次请求时在服务端渲染页面，适合数据频繁变化的场景。
          </p>
        </div>

        {/* SSG 说明 */}
        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded">
          <h3 className="font-medium text-green-800 dark:text-green-300 mb-2">
            SSG (静态站点生成)
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            在构建时预渲染页面，适合数据不频繁变化的场景。
          </p>
        </div>

        {/* ISR 说明 */}
        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded">
          <h3 className="font-medium text-purple-800 dark:text-purple-300 mb-2">
            ISR (增量静态再生)
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            结合SSG和SSR的优点，可以在不重新构建的情况下更新页面。
          </p>
        </div>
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
            Next.js 教学项目 - 服务端渲染示例
          </p>
        </div>
      </footer>
    </div>
  );
}
