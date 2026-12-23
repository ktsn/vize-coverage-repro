import router from 'vue-router/vite'
import vue from '@vitejs/plugin-vue'
import { vize } from '@vizejs/vite-plugin'
import { vize as old } from 'vize-old'

const plugin = { vue, old, vize }[process.env.SFC || 'vize']

export default {
  plugins: [router({ dts: false, watch: false, caseSensitive: true }), plugin()],
  test: {
    fsModuleCache: false,
    environment: 'happy-dom',
    coverage: {
      provider: 'v8',
      include: ['src/pages/Old.vue'],
      reporter: ['text', 'json'],
    },
  },
}
