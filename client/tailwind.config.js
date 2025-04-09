/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}', // Ensure all files are scanned for Tailwind classes
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
