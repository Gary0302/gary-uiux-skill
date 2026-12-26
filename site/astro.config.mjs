import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://uiux.garyyang.in',
  trailingSlash: 'always',
  prefetch: true,
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/demo/'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-Hant' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
})
