/**
 * Vite 配置文件（整个前端的「构建与开发服务器」开关）
 *
 * 原理：
 *   Vite 在开发时用原生 ES 模块，启动快；打包时用 Rollup。这里的配置告诉 Vite：
 *   1) 使用 Vue 插件处理 .vue 文件；
 *   2) 开发服务器端口、代理（把前端的 /api 转发到后端，避免浏览器跨域）；
 *   3) 添加性能优化插件。
 *
 * 实例：
 *   终端执行 `npm run dev` 时，会读取本文件；访问 http://localhost:5173 时，
 *   若代码请求 `/api/xxx`，会被代理到 `http://localhost:8080/api/xxx`（与 app.config 里 target 一致）。
 */
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import compression from 'vite-plugin-compression'
import { visualizer } from 'rollup-plugin-visualizer'
// defineConfig 提供类型提示；第二个参数是 Vite 的「模式」如 development
export default defineConfig(({ mode }) => {
  // 加载 .env / .env.development 里的变量（仅 VITE_ 前缀会暴露给前端代码）
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      vue(),
      // 生产环境启用Gzip压缩
      mode === 'production' && compression({
        verbose: true,
        disable: false,
        threshold: 10240,
        algorithm: 'gzip',
        ext: '.gz'
      }),
      // 构建分析
      visualizer({
        open: true,
        gzipSize: true,
        brotliSize: true
      })
    ],
    resolve: {
      alias: {
        // 在代码里可用 import xxx from '@/api/...' 代替长相对路径
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    server: {
      // 开发服务器端口：不要写死在业务代码里，这里集中配置
      port: Number(env.VITE_DEV_SERVER_PORT) || 5173,
      proxy: {
        // 前端 axios 若使用「相对路径」/api，则走此代理，避免 CORS
        '/api': {
          target: env.VITE_PROXY_TARGET || 'http://localhost:8081',
          changeOrigin: true
        }
      }
    }
  }
})
