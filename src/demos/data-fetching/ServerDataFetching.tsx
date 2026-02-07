/**
 * 数据获取示例 - 服务端数据获取
 * 展示如何在服务端组件中获取数据
 */
export default async function ServerDataFetching() {
  // 在服务端获取数据
  const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
  const posts = await res.json();

  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">服务端数据获取</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        这是一个服务端组件，在服务端获取数据后直接渲染。
        数据获取在构建时或请求时在服务端完成，客户端直接接收渲染好的HTML。
      </p>

      <div className="space-y-4">
        {posts.map((post: any) => (
          <div key={post.id} className="p-4 bg-white dark:bg-gray-700 rounded">
            <h3 className="text-lg font-medium mb-2">{post.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
              {post.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded">
        <h3 className="font-medium text-blue-800 dark:text-blue-300 mb-2">
          服务端数据获取特点：
        </h3>
        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
          <li>使用 async/await 直接在组件中获取数据</li>
          <li>数据获取在服务端完成，客户端无需等待</li>
          <li>有利于SEO，搜索引擎能直接爬取数据</li>
          <li>适合获取初始数据和公共数据</li>
        </ul>
      </div>
    </div>
  );
}
