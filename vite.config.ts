import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { redact } from '@tanstack/redact/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    cloudflare(),
    tanstackStart({
      router: { codeSplittingOptions: { defaultBehavior: [] } },
      prerender: { enabled: true },
      // First paint needs the whole stylesheet, so the HTML brings it along.
      server: { build: { inlineCss: true } },
    }),
    react(),
    redact({ features: { activity: false, fragmentRefs: false, portal: false } }),
    tailwindcss(),
  ],
});
