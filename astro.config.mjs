import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// المصدر الوحيد لعنوان الموقع.
const SITE_URL = 'https://mubarakiyasouk.com';

export default defineConfig({
  site: SITE_URL || undefined,
  output: 'server',
  adapter: cloudflare({configPath: './wrangler.jsonc'}),
  vite: {
    plugins: [tailwindcss()]
  }
});
