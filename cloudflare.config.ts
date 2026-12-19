import type { CloudflareConfig } from 'cf/config';

export default {
  worker: {
    name: 'portfolio',
    entrypoint: '@tanstack/react-start/server-entry',
    compatibilityDate: '2026-10-01',
    compatibilityFlags: ['nodejs_compat'],
  },
} satisfies CloudflareConfig;
