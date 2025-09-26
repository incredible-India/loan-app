/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: '#0F6FFF',
        success: '#22c55e',
      },
      boxShadow: {
        card: '0 6px 20px -10px rgba(16,24,40,0.12)',
      },
      borderRadius: {
        xl: '14px',
      }
    },
  },
  plugins: [],
}
