import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base를 상대 경로로 두어 GitHub Pages 등 하위 경로에서도 그대로 동작합니다.
export default defineConfig({
  base: './',
  plugins: [react()],
});
