import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // 关键修改：使用仓库名称作为基础路径
  base: '/my-vue3-PumpFlow/',
  build: {
    outDir: 'dist',
    // 可选：确保资源文件正确命名
    assetsDir: 'assets'
  }
})