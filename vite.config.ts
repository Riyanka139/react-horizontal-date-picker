import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    ...(command === 'build'
      ? [
          dts({
            tsconfigPath: resolve(__dirname, 'tsconfig.lib.json'),
            include: ['src'],
            entryRoot: 'src',
            insertTypesEntry: true,
          }),
        ]
      : []),
  ],
  publicDir: false,
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'ReactHorizontalDatePicker',
      formats: ['es'],
      fileName: 'index',
    },
    cssCodeSplit: false,
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', 'date-fns'],
      output: {
        assetFileNames: 'style.css',
      },
    },
  },
}))
