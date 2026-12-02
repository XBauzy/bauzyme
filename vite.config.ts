import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// 多页站点：把根目录下 5 个 HTML 都作为构建入口
const page = (name: string) => fileURLToPath(new URL(`./${name}`, import.meta.url))

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        index: page('index.html'),
        blog: page('blog.html'),
        article: page('article.html'),
        ai: page('ai.html'),
        about: page('about.html'),
      },
    },
  },
})
