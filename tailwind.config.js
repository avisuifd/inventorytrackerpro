/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        navy: '#14243A', brand: { DEFAULT: '#2563EB', light: '#EAF1FF', dark: '#1D4ED8' },
        page: '#F5F7FA', ink: '#182230', muted: '#667085', line: '#E3E8EF',
        ok: '#16A36A', warn: '#D97706', bad: '#DC2626',
      },
      boxShadow: { card: '0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.04)' },
    },
  },
  plugins: [],
}
