import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { portfolioData } from './src/data/portfolio.js'

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character])

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html
          .replace('__PORTFOLIO_TITLE__', escapeHtml(portfolioData.site.title))
          .replace('__PORTFOLIO_DESCRIPTION__', escapeHtml(portfolioData.site.description)),
      },
    },
  ],
})
