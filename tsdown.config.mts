import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig } from 'tsdown'

// Pass EXTERNAL_DEPS=false to bundle this project including all dependencies.
// Useful to analyze the bundle size.
const useExternal = process.env['EXTERNAL_DEPS']?.toLowerCase() !== 'false'

export default defineConfig({
  entry: 'src/index.tsx',
  outDir: 'build',
  platform: 'browser',
  target: 'baseline-widely-available',
  sourcemap: true,
  dts: useExternal,
  banner: {
    js: `'use client';`,
  },
  checks: {
    moduleLevelDirective: false,
  },
  copy: [
    {
      from: 'src/styles/tooltips.css',
      to: 'build',
    },
  ],
  ...(!useExternal && {
    deps: {
      alwaysBundle: [/.*/u],
      onlyBundle: false,
    },
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
    plugins: [
      visualizer({
        filename: 'bundle.html',
      }),
    ],
  }),
})
