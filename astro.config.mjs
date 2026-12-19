import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import db from '@astrojs/db';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
// https://astro.build/config
export default defineConfig({
  site: "https://ricel123.vercel.app",

  vite: {
    plugins: [tailwindcss()]
  },

  fonts: [
    {
      provider: fontProviders.local(),
      name: "Lato",
      cssVariable: "--font-lato",
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/Lato-Light.ttf"],
            weight: 400,
            style: "normal"
          }
        ]
      }
    }
  ],

  output: 'static',
  integrations: [db(), mdx(), sitemap()],
  adapter: vercel()
});