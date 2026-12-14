import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

function inlineCssPlugin() {
  return {
    name: 'inline-css-plugin',
    enforce: 'post',
    generateBundle(options, bundle) {
      const cssKeys = Object.keys(bundle).filter(
        (key) => key.startsWith('assets/') && key.endsWith('.css') && !key.includes('vendor-katex')
      );

      if (!cssKeys.length) return;

      const inlinedFiles = new Set();

      for (const [htmlKey, htmlFile] of Object.entries(bundle)) {
        if (!htmlKey.endsWith('.html') || typeof htmlFile.source !== 'string') continue;

        for (const cssKey of cssKeys) {
          const cssFileName = cssKey.split('/').pop();
          const escapedFileName = cssFileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const linkRegex = new RegExp(
            `<link[^>]*rel=["']stylesheet["'][^>]*href=["'][^"']*${escapedFileName}["'][^>]*>`,
            'g'
          );

          if (linkRegex.test(htmlFile.source)) {
            htmlFile.source = htmlFile.source.replace(
              linkRegex,
              () => `<style>${bundle[cssKey].source}</style>`
            );
            inlinedFiles.add(cssKey);
          }
        }
      }

      // Only delete inlined CSS assets if no JS chunk still references them via Vite preload map
      for (const cssKey of inlinedFiles) {
        const cssFileName = cssKey.split('/').pop();
        const isReferencedInJs = Object.entries(bundle).some(
          ([k, f]) => k.endsWith('.js') && typeof f.code === 'string' && f.code.includes(cssFileName)
        );
        if (!isReferencedInJs) {
          delete bundle[cssKey];
        }
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), inlineCssPlugin()],
  base: '/render-flow/', // GitHub Pages repo name — adjust if repo name differs
  build: {
    chunkSizeWarningLimit: 3000,
    modulePreload: {
      resolveDependencies(filename, deps) {
        return deps.filter(
          (dep) =>
            !dep.includes('vendor-katex') &&
            !dep.includes('vendor-mermaid') &&
            !dep.includes('vendor-html-to-image')
        );
      },
    },
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        docs: resolve(__dirname, 'docs.html'),
      },
      output: {
        manualChunks(id) {
          // Never force CSS (e.g. lazy katex.min.css) into shared JS vendor chunks
          if (id.endsWith('.css')) {
            return undefined;
          }
          // Keep Vite's preload helper in the shared vendor chunk
          if (id.includes('vite/preload-helper') || id.includes('vite/modulepreload-polyfill')) {
            return 'vendor';
          }
          if (id.includes('node_modules')) {
            if (
              id.includes('node_modules/mermaid') ||
              id.includes('node_modules/@mermaid-js') ||
              id.includes('node_modules/cytoscape') ||
              id.includes('node_modules/cytoscape-cose-bilkent') ||
              id.includes('node_modules/cytoscape-fcose') ||
              id.includes('node_modules/layout-base') ||
              id.includes('node_modules/cose-base') ||
              id.includes('node_modules/dagre-d3-es') ||
              id.includes('node_modules/d3/') ||
              id.includes('node_modules/d3-') ||
              id.includes('node_modules/lodash-es') ||
              id.includes('node_modules/@upsetjs/venn.js') ||
              id.includes('node_modules/@braintree/sanitize-url') ||
              id.includes('node_modules/@iconify') ||
              id.includes('node_modules/fastdom') ||
              id.includes('node_modules/ts-dedent') ||
              id.includes('node_modules/marked') ||
              id.includes('node_modules/es-toolkit') ||
              id.includes('node_modules/roughjs') ||
              id.includes('node_modules/khroma') ||
              id.includes('node_modules/dayjs') ||
              id.includes('node_modules/stylis')
            ) {
              return 'vendor-mermaid';
            }
            if (id.includes('node_modules/katex')) {
              return 'vendor-katex';
            }
            if (id.includes('node_modules/html-to-image')) {
              return 'vendor-html-to-image';
            }
            // Keep Notes-mode SSR renderer out of the eager shared vendor chunk
            if (id.includes('node_modules/react-dom') && id.includes('server')) {
              return undefined;
            }
            // Keep dynamically imported CodeMirror language parsers out of the eager shared vendor chunk
            if (
              id.includes('node_modules/@codemirror/lang-') ||
              id.includes('node_modules/@lezer/html') ||
              id.includes('node_modules/@lezer/css') ||
              id.includes('node_modules/@lezer/javascript') ||
              id.includes('node_modules/@lezer/json') ||
              id.includes('node_modules/@lezer/markdown')
            ) {
              return undefined;
            }
            return 'vendor';
          }
        }
      }
    }
  }
})
