/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        event: {
          running: '#10b981',
          planting: '#3b82f6',
          done: '#6366f1',
        },
        status: {
          pending: '#f59e0b',
          inprocess: '#3b82f6',
          rejected: '#ef4444',
          done: '#10b981',
        },
      },
    },
  },
  plugins: [],
}