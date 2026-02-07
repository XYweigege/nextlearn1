import Image from 'next/image';

/**
 * 优化技巧示例 - 图片优化
 * 展示如何使用Next.js的Image组件来优化图片加载
 */
export default function ImageOptimization() {
  return (
    <div className="p-6 border rounded-lg bg-gray-50 dark:bg-gray-800/50">
      <h2 className="text-2xl font-bold mb-4">图片优化示例</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        这是一个图片优化的示例，展示了如何使用Next.js的Image组件来优化图片加载。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* 示例1：基本使用 */}
        <div>
          <h3 className="text-lg font-medium mb-3">基本使用</h3>
          <div className="relative w-full h-64 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
            <Image
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20landscape%20mountain%20lake%20nature&image_size=landscape_16_9"
              alt="自然风景"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            自动优化的图片，支持响应式尺寸
          </p>
        </div>

        {/* 示例2：占位符 */}
        <div>
          <h3 className="text-lg font-medium mb-3">带占位符</h3>
          <div className="relative w-full h-64 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
            <Image
              src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20city%20skyline%20architecture&image_size=landscape_16_9"
              alt="城市天际线"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
            />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            带模糊占位符的图片，提升用户体验
          </p>
        </div>
      </div>

      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded">
        <h3 className="font-medium text-blue-800 dark:text-blue-300 mb-2">
          Image组件特点：
        </h3>
        <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-1">
          <li>自动图片优化，根据设备尺寸提供合适的图片</li>
          <li>延迟加载，只在图片进入视口时加载</li>
          <li>支持模糊占位符，提升加载体验</li>
          <li>自动格式转换，使用WebP等现代格式</li>
          <li>防止布局偏移，提高CLS分数</li>
        </ul>
      </div>
    </div>
  );
}
