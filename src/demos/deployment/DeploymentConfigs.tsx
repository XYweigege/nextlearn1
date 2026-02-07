/**
 * 部署指南示例 - 部署配置文件
 * 展示不同部署平台的配置文件示例
 */
export default function DeploymentConfigs() {
  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">部署配置示例</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        这是一个部署配置的示例，展示了不同部署平台的配置文件。
      </p>

      <div className="space-y-6 mb-6">
        {/* Vercel 配置 */}
        <div>
          <h3 className="text-lg font-medium mb-3 text-blue-600 dark:text-blue-400">
            Vercel 配置 (vercel.json)
          </h3>
          <div className="p-4 bg-gray-900 rounded text-gray-300 text-sm font-mono overflow-x-auto">
            <pre>{`{
  "version": 2,
  "builds": [
    {
      "src": "next.config.js",
      "use": "@vercel/next"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}`}</pre>
          </div>
        </div>

        {/* Netlify 配置 */}
        <div>
          <h3 className="text-lg font-medium mb-3 text-green-600 dark:text-green-400">
            Netlify 配置 (netlify.toml)
          </h3>
          <div className="p-4 bg-gray-900 rounded text-gray-300 text-sm font-mono overflow-x-auto">
            <pre>{`[build]
  command = "npm run build"
  publish = ".next/static"
  functions = ".netlify/functions"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[dev]
  command = "npm run dev"
  port = 3000
  publish = ".next/static"
  functions = ".netlify/functions"
`}</pre>
          </div>
        </div>

        {/* GitHub Actions 配置 */}
        <div>
          <h3 className="text-lg font-medium mb-3 text-purple-600 dark:text-purple-400">
            GitHub Actions 配置 (.github/workflows/deploy.yml)
          </h3>
          <div className="p-4 bg-gray-900 rounded text-gray-300 text-sm font-mono overflow-x-auto">
            <pre>{`name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build && npm run export
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: secrets.GITHUB_TOKEN
          publish_dir: ./out
`}</pre>
          </div>
        </div>
      </div>

      <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded">
        <h3 className="font-medium text-purple-800 dark:text-purple-300 mb-2">
          部署平台特点：
        </h3>
        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
          <li>
            <strong>Vercel</strong>：Next.js
            官方推荐，零配置部署，支持自动预览环境
          </li>
          <li>
            <strong>Netlify</strong>：支持表单处理和边缘函数，部署速度快
          </li>
          <li>
            <strong>GitHub Pages</strong>
            ：免费托管，适合静态站点，需要手动配置构建流程
          </li>
          <li>
            <strong>自定义服务器</strong>：完全控制部署环境，适合复杂项目
          </li>
        </ul>
      </div>
    </div>
  );
}
