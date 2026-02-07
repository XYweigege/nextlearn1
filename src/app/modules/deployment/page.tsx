import Link from "next/link";

/**
 * Next.js 部署指南教学页面
 * 包含 Vercel、Netlify、GitHub Pages 等部署平台的详细说明
 */
export default function DeploymentPage() {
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
            Next.js 部署指南
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            学习如何部署 Next.js 应用
          </p>
        </header>

        {/* 部署平台概述 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            部署平台对比
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                Vercel
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                Next.js 的官方托管平台，提供最佳的 Next.js 支持
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>零配置部署</li>
                <li>自动 HTTPS</li>
                <li>全球 CDN</li>
                <li>预览环境</li>
                <li>集成 GitHub/GitLab/Bitbucket</li>
              </ul>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                Netlify
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                流行的静态站点托管平台，支持 Next.js
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>简单部署流程</li>
                <li>CDN 加速</li>
                <li>表单处理</li>
                <li>分支部署</li>
                <li>集成 GitHub/GitLab/Bitbucket</li>
              </ul>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                GitHub Pages
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">
                免费的静态站点托管服务，适合个人项目
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
                <li>完全免费</li>
                <li>与 GitHub 集成</li>
                <li>支持自定义域名</li>
                <li>静态站点托管</li>
                <li>需要 GitHub Actions 构建</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Vercel 部署 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Vercel 部署
          </h2>
          <div className="space-y-8">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                为什么选择 Vercel？
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Vercel 是 Next.js 的官方托管平台，由 Next.js
                的创建者维护，提供最佳的 Next.js 支持和优化。
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>零配置部署 Next.js 应用</li>
                <li>自动优化 Next.js 性能</li>
                <li>全球边缘网络，提供更快的加载速度</li>
                <li>内置预览环境，方便团队协作</li>
                <li>支持 Serverless Functions 和 Edge Functions</li>
                <li>与 GitHub、GitLab、Bitbucket 无缝集成</li>
              </ul>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                部署步骤
              </h3>
              <ol className="list-decimal pl-5 text-gray-700 dark:text-gray-300 space-y-4">
                <li>
                  <span className="font-medium">创建 Vercel 账户：</span>
                  访问{" "}
                  <a
                    href="https://vercel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    vercel.com
                  </a>{" "}
                  并注册账户
                </li>
                <li>
                  <span className="font-medium">连接代码仓库：</span>在 Vercel
                  控制台中，点击 "New Project"，选择你的 GitHub/GitLab/Bitbucket
                  仓库
                </li>
                <li>
                  <span className="font-medium">配置项目：</span>
                  Vercel 会自动检测 Next.js 项目，无需额外配置
                </li>
                <li>
                  <span className="font-medium">部署项目：</span>
                  点击 "Deploy" 按钮，Vercel 会自动构建和部署你的应用
                </li>
                <li>
                  <span className="font-medium">访问应用：</span>
                  部署完成后，Vercel
                  会提供一个域名，你可以通过该域名访问你的应用
                </li>
              </ol>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                环境变量配置
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                在 Vercel 中，你可以通过项目设置配置环境变量：
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`// 1. 在 Vercel 控制台中，进入项目设置
// 2. 点击 "Environment Variables"
// 3. 添加环境变量，例如：

// 生产环境变量
NEXT_PUBLIC_API_URL=https://api.example.com
DATABASE_URL=postgresql://user:password@localhost:5432/dbname

// 开发环境变量（可选）
// 可以在本地使用 .env.local 文件

// .env.local 文件示例
NEXT_PUBLIC_API_URL=http://localhost:3000/api
DATABASE_URL=postgresql://user:password@localhost:5432/dev_db`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Netlify 部署 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Netlify 部署
          </h2>
          <div className="space-y-8">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                Netlify 部署步骤
              </h3>
              <ol className="list-decimal pl-5 text-gray-700 dark:text-gray-300 space-y-4">
                <li>
                  <span className="font-medium">创建 Netlify 账户：</span>
                  访问{" "}
                  <a
                    href="https://netlify.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    netlify.com
                  </a>{" "}
                  并注册账户
                </li>
                <li>
                  <span className="font-medium">连接代码仓库：</span>在 Netlify
                  控制台中，点击 "Add new site" → "Import an existing project"
                </li>
                <li>
                  <span className="font-medium">配置构建设置：</span>
                  填写以下构建设置：
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>
                      Build command: <code>npm run build</code>
                    </li>
                    <li>
                      Publish directory: <code>.next</code>
                    </li>
                    <li>
                      Runtime: <code>Next.js</code>
                    </li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">部署项目：</span>
                  点击 "Deploy site"，Netlify 会自动构建和部署你的应用
                </li>
                <li>
                  <span className="font-medium">访问应用：</span>
                  部署完成后，Netlify
                  会提供一个域名，你可以通过该域名访问你的应用
                </li>
              </ol>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                Netlify 配置文件
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                你也可以在项目根目录创建 <code>netlify.toml</code> 文件来配置
                Netlify 部署：
              </p>
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {`# netlify.toml

[build]
  command = "npm run build"
  publish = ".next"
  functions = "netlify/functions"

[dev]
  command = "npm run dev"
  port = 3000

[[plugins]]
  package = "@netlify/plugin-nextjs"

[headers]
  # 配置安全头
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* GitHub Pages 部署 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            GitHub Pages 部署
          </h2>
          <div className="space-y-8">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                GitHub Pages 部署步骤
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                GitHub Pages 只支持静态站点托管，因此需要使用{" "}
                <code>next export</code> 命令导出静态版本：
              </p>
              <ol className="list-decimal pl-5 text-gray-700 dark:text-gray-300 space-y-4">
                <li>
                  <span className="font-medium">配置 package.json：</span>
                  添加 export 脚本
                </li>
                <li>
                  <span className="font-medium">
                    创建 GitHub Actions workflow：
                  </span>
                  自动构建和部署
                </li>
                <li>
                  <span className="font-medium">配置 GitHub Pages：</span>
                  在仓库设置中启用 GitHub Pages
                </li>
              </ol>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                配置文件示例
              </h3>
              <div className="space-y-6">
                {/* package.json 配置 */}
                <div>
                  <h4 className="font-medium mb-2">package.json 配置</h4>
                  <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                    <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                      {`// package.json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "export": "next export",
    "deploy": "npm run build && npm run export"
  }
}`}
                    </pre>
                  </div>
                </div>

                {/* GitHub Actions workflow */}
                <div>
                  <h4 className="font-medium mb-2">GitHub Actions Workflow</h4>
                  <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                    <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                      {`# .github/workflows/deploy.yml

name: Deploy to GitHub Pages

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
      
      - name: Build and export
        run: |
          npm run build
          npm run export
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: secrets.GITHUB_TOKEN
          publish_dir: ./out`}
                    </pre>
                  </div>
                </div>

                {/* next.config.js 配置 */}
                <div>
                  <h4 className="font-medium mb-2">next.config.js 配置</h4>
                  <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
                    <pre className="text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
                      {`// next.config.js

/** @type {import('next').NextConfig} */
const nextConfig = {
  // 配置输出目录
  output: 'export',
  
  // 配置基础路径（如果部署在子路径）
  // basePath: '/my-app',
  
  // 配置图片域名
  images: {
    unoptimized: true, // GitHub Pages 需要禁用图片优化
  },
};

export default nextConfig;`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 部署最佳实践 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            部署最佳实践
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                环境配置
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>
                  <span className="font-medium">使用环境变量：</span>
                  不同环境使用不同的环境变量
                </li>
                <li>
                  <span className="font-medium">敏感信息保护：</span>
                  不要将敏感信息硬编码到代码中
                </li>
                <li>
                  <span className="font-medium">环境变量分类：</span>
                  使用 .env.local、.env.development、.env.production
                </li>
                <li>
                  <span className="font-medium">构建时变量：</span>
                  区分构建时和运行时变量
                </li>
                <li>
                  <span className="font-medium">变量验证：</span>
                  在应用启动时验证必要的环境变量
                </li>
              </ul>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                CI/CD 配置
              </h3>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>
                  <span className="font-medium">自动化测试：</span>
                  在部署前运行测试
                </li>
                <li>
                  <span className="font-medium">代码质量检查：</span>
                  运行 lint 和类型检查
                </li>
                <li>
                  <span className="font-medium">多环境部署：</span>
                  配置测试、预发布和生产环境
                </li>
                <li>
                  <span className="font-medium">部署通知：</span>
                  配置部署成功/失败通知
                </li>
                <li>
                  <span className="font-medium">回滚机制：</span>
                  配置快速回滚能力
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 性能监控 */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            部署后监控
          </h2>
          <div className="space-y-8">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                监控工具
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Vercel Analytics</h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    内置的流量和性能分析工具
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Google Analytics</h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    全面的用户行为分析
                  </p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Sentry</h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    错误监控和性能追踪
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-4">
                健康检查
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                部署后，建议进行以下健康检查：
              </p>
              <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                <li>检查应用是否正常加载</li>
                <li>测试所有页面和功能</li>
                <li>验证 API 连接是否正常</li>
                <li>检查页面加载性能</li>
                <li>测试响应式设计</li>
                <li>验证 SEO 元标签</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 下一步指南 */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            下一步
          </h2>
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800/50 dark:to-blue-900/20 p-6 rounded-lg">
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              现在你已经掌握了 Next.js 的部署方法，接下来可以：
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                返回首页
              </Link>
              <a
                href="https://nextjs.org/docs/deployment"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                查看官方文档
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
