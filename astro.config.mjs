// @ts-check
import { defineConfig } from 'astro/config';

// Load local, uncommitted settings (DEV_HOST, DEV_BIND) from .env if it exists.
// A missing file is fine; any other error (such as a malformed .env) should surface.
try {
  process.loadEnvFile();
} catch (err) {
  if (/** @type {NodeJS.ErrnoException} */ (err).code !== 'ENOENT') throw err;
}

// https://astro.build/config
export default defineConfig({
  server: {
    // Defaults to loopback only. Set DEV_BIND=0.0.0.0 in .env when running
    // inside a Docker container (see the README for why).
    host: process.env.DEV_BIND || '127.0.0.1',
    allowedHosts: process.env.DEV_HOST ? [process.env.DEV_HOST] : [],
  },
});
