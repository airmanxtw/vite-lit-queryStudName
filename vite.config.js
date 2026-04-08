import { defineConfig } from 'vite'
import { readFileSync } from 'fs'

const { version } = JSON.parse(readFileSync('./package.json', 'utf-8'))

export default defineConfig({
  build: {
    lib: {
      entry: './src/query-stud-name.js',
      name: 'QueryStudName',
      fileName: () => `query-stud-name-${version}.js`,
      formats: ['es']
    },
    // rollupOptions: {
    //   external: ['lit']
    // }
  }
})
