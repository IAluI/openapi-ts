import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input:
    'https://raw.githubusercontent.com/swagger-api/swagger-petstore/master/src/main/resources/openapi.yaml',
  output: {
    format: 'prettier',
    lint: 'eslint',
    path: './src/client',
  },
  plugins: [
    {
      name: '@hey-api/client-fetch',
      runtimeConfigPath: '../hey-api.ts',
    },
    '@hey-api/schemas',
    {
      dates: {
        offset: true,
      },
      name: 'zod',
    },
    {
      name: '@hey-api/sdk',
      validator: 'zod',
    },
    {
      enums: 'javascript',
      name: '@hey-api/typescript',
    },
  ],
});
