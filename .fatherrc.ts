import { defineConfig } from 'father';

export default defineConfig({
  plugins: ['@rc-component/father-plugin'],
  // Keep the published JavaScript compatible with older Chromium WebViews.
  targets: {
    chrome: 80,
  },
  umd: {
    name: 'antdCssinjs',
    externals: {
      react: 'React',
      'react-dom': 'ReactDOM',
    },
  },
});
