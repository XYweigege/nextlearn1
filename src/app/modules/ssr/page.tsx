import Link from "next/link";

/**
 * Next.js 服务端渲染教学页面
 * 包含 SSR、SSG 和 ISR 的详细说明和示例
 */
export default function SSRPage() {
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
            Next.js 服务端渲染
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            深入理解 SSR、SSG 和 ISR
          </p>
        </header>

        {/* 渲染方式概述 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            渲染方式对比
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-yellow-800 dark:text-yellow-300 mb-3">
                SSR
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                服务端渲染 (Server-Side Rendering)
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>每次请求都在服务端渲染</li>
                <li>适合动态内容</li>
                <li>更好的 SEO</li>
                <li>初始加载较慢</li>
              </ul>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-green-800 dark:text-green-300 mb-3">
                SSG
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                静态站点生成 (Static Site Generation)
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>构建时生成静态页面</li>
                <li>适合静态内容</li>
                <li>最佳性能</li>
                <li>内容更新需要重新构建</li>
              </ul>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-purple-800 dark:text-purple-300 mb-3">
                ISR
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                增量静态再生 (Incremental Static Regeneration)
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>构建时生成，之后按需更新</li>
                <li>适合半动态内容</li>
                <li>兼顾性能和新鲜度</li>
                <li>可设置重新验证时间</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SSR 详细介绍 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            服务端渲染 (SSR)
          </h2>
          <div className="space-y-8">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-yellow-800 dark:text-yellow-300 mb-3">
                什么是 SSR？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                SSR 是指在服务端将 React 组件渲染为 HTML，然后将完整的 HTML
                发送给客户端。客户端接收到 HTML 后，会将其与 React 组件进行
                hydration，使其变为可交互的应用。
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                SSR
                适用于需要频繁更新的动态内容，或者需要根据请求参数生成不同内容的页面。
              </p>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                App Router 中的 SSR
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                在 App Router
                中，所有组件默认都是服务端组件，会在服务端进行渲染。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// App Router 中的 SSR 示例
// src/app/profile/page.tsx

/**
 * 用户个人资料页面
 * 使用服务端渲染获取用户数据
 */
export default async function ProfilePage() {
  // 在服务端获取用户数据
  const res = await fetch('https://api.example.com/user/profile');
  const user = await res.json();

  return (
    <div>
      <h1>{user.name}'s Profile</h1>
      <p>Email: {user.email}</p>
      <p>Joined: {user.joinedAt}</p>
    </div>
  );
}`}
                </pre>
              </div>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                Pages Router 中的 SSR
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                在 Pages Router 中，使用 getServerSideProps 函数来实现 SSR。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// Pages Router 中的 SSR 示例
// pages/profile.tsx

/**
 * 用户个人资料页面
 * 使用 getServerSideProps 获取服务端数据
 */
export async function getServerSideProps() {
  // 在服务端获取用户数据
  const res = await fetch('https://api.example.com/user/profile');
  const user = await res.json();

  return {
    props: {
      user,
    },
  };
}

export default function ProfilePage({ user }) {
  return (
    <div>
      <h1>{user.name}'s Profile</h1>
      <p>Email: {user.email}</p>
      <p>Joined: {user.joinedAt}</p>
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* SSG 详细介绍 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            静态站点生成 (SSG)
          </h2>
          <div className="space-y-8">
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-green-800 dark:text-green-300 mb-3">
                什么是 SSG？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                SSG 是指在构建时将 React 组件渲染为静态 HTML
                文件，这些文件可以直接部署到 CDN。用户请求时，CDN 直接返回静态
                HTML，无需在服务端进行渲染。
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                SSG 适用于内容不经常变化的页面，如博客文章、产品详情页等。
              </p>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                Pages Router 中的 SSG
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                在 Pages Router 中，使用 getStaticProps 函数来实现 SSG。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// Pages Router 中的 SSG 示例
// pages/blog/[slug].tsx

/**
 * 博客文章页面
 * 使用 getStaticProps 和 getStaticPaths 实现 SSG
 */
export async function getStaticPaths() {
  // 获取所有博客文章的路径
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  const paths = posts.map(post => ({
    params: { slug: post.slug },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  // 获取单个博客文章
  const res = await fetch('https://api.example.com/posts/' + params.slug);
  const post = await res.json();

  return {
    props: {
      post,
    },
  };
}

export default function BlogPostPage({ post }) {
  return (
    <div>
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* ISR 详细介绍 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            增量静态再生 (ISR)
          </h2>
          <div className="space-y-8">
            <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-purple-800 dark:text-purple-300 mb-3">
                什么是 ISR？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                ISR 是 Next.js
                的一项创新功能，它允许你在构建时生成静态页面，然后在后续请求中增量更新这些页面。当用户请求一个过期的页面时，Next.js
                会在后台重新生成该页面，并将新的静态页面提供给下一个用户。
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                ISR
                适用于需要定期更新但不需要实时更新的内容，如新闻文章、产品列表等。
              </p>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                Pages Router 中的 ISR
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                在 Pages Router 中，通过在 getStaticProps 中设置 revalidate
                属性来实现 ISR。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// Pages Router 中的 ISR 示例
// pages/blog/[slug].tsx

export async function getStaticPaths() {
  // 获取所有博客文章的路径
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  const paths = posts.map(post => ({
    params: { slug: post.slug },
  }));

  return {
    paths,
    fallback: 'blocking', // 支持新的文章
  };
}

export async function getStaticProps({ params }) {
  // 获取单个博客文章
  const res = await fetch('https://api.example.com/posts/' + params.slug);
  const post = await res.json();

  return {
    props: {
      post,
    },
    revalidate: 60, // 60秒后重新生成
  };
}

export default function BlogPostPage({ post }) {
  return (
    <div>
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </div>
  );
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 渲染方式选择指南 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            如何选择渲染方式
          </h2>
          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-blue-200 dark:border-blue-800">
                  <th className="py-3 px-4 text-left text-blue-800 dark:text-blue-300">
                    场景
                  </th>
                  <th className="py-3 px-4 text-left text-blue-800 dark:text-blue-300">
                    推荐渲染方式
                  </th>
                  <th className="py-3 px-4 text-left text-blue-800 dark:text-blue-300">
                    原因
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700 dark:text-gray-300">
                <tr className="border-b border-blue-200 dark:border-blue-800">
                  <td className="py-3 px-4">博客文章、产品详情</td>
                  <td className="py-3 px-4">SSG</td>
                  <td className="py-3 px-4">内容不常变化，需要最佳性能</td>
                </tr>
                <tr className="border-b border-blue-200 dark:border-blue-800">
                  <td className="py-3 px-4">新闻列表、商品库存</td>
                  <td className="py-3 px-4">ISR</td>
                  <td className="py-3 px-4">
                    内容定期更新，需要兼顾性能和新鲜度
                  </td>
                </tr>
                <tr className="border-b border-blue-200 dark:border-blue-800">
                  <td className="py-3 px-4">用户个人资料、购物车</td>
                  <td className="py-3 px-4">SSR</td>
                  <td className="py-3 px-4">内容高度动态，需要实时数据</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">管理后台、仪表板</td>
                  <td className="py-3 px-4">客户端渲染</td>
                  <td className="py-3 px-4">
                    不需要 SEO，用户已登录，内容高度交互
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 最佳实践 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            最佳实践
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                SSR 最佳实践
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>只在必要时使用 SSR</li>
                <li>优化服务端数据获取</li>
                <li>使用缓存减少重复渲染</li>
                <li>处理服务端错误</li>
                <li>监控服务端性能</li>
              </ul>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                SSG/ISR 最佳实践
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>合理设置 revalidate 时间</li>
                <li>使用 fallback 处理动态内容</li>
                <li>优化构建时间</li>
                <li>使用增量构建</li>
                <li>监控静态页面更新</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 下一步指南 */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            下一步
          </h2>
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 p-6 rounded-lg">
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              现在你已经深入理解了 Next.js 的渲染方式，接下来可以学习：
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/modules/client-components"
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                学习客户端组件
              </Link>
              <Link
                href="/modules/styling"
                className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
              >
                学习样式方案
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
