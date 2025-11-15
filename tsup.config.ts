import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts', 'src/route/[...nextauth].ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  target: 'es2020',
  platform: 'node', // ← MUDOU: agora é node (API route)
  esbuildOptions(options) {
    options.jsx = 'automatic';
  },
});