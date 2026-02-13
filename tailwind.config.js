/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                maroon: { 950: '#2A0A10', 900: '#450F18', 800: '#681822', 700: '#8B1E2B' },
                gold: { 200: '#FCEDA8', 300: '#FCD872', 400: '#EAB308', 500: '#C29204' },
                cream: { 50: '#FFFAF0', 100: '#FDF5E6', 200: '#F5E6D3' },
                dark: { 950: '#0C0A09', 900: '#1C1917' }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Poppins', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
