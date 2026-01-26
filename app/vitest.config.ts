import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      'react-native': path.resolve(__dirname, 'src/test/mocks/reactNativeMock.tsx'),
      'expo-constants': path.resolve(__dirname, 'src/test/mocks/expoConstantsMock.ts'),
    },
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: ['src/test/setup.ts'],
  },
});
