/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#101114',
        muted: '#5c6670',
        line: '#e7e3dd',
        paper: '#f9f8f6',
        forest: '#045d45',
        mint: '#10c785',
        navy: '#0f2235'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 14px 30px rgba(16, 17, 20, 0.08)',
        soft: '0 8px 20px rgba(16, 17, 20, 0.08)'
      }
    }
  },
  plugins: []
};
