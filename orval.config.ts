import { defineConfig } from 'orval'

export default defineConfig({
  developerSocial: {
    input: {
      target: process.env.API_OPENAPI_URL ?? 'http://localhost:3333/docs-json',
    },
    output: {
      mode: 'tags-split',
      target: './src/lib/api/generated',
      schemas: './src/lib/api/model',
      client: 'react-query',
      clean: true,
      override: {
        mutator: {
          path: './src/lib/api/axios.ts',
          name: 'axiosInstance',
        },
      },
    },
  },
})
