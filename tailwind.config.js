/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                background: '#0f172a', // Slate 900
                surface: '#1e293b',    // Slate 800
                primary: {
                    400: '#2dd4bf', // Teal 400
                    500: '#14b8a6', // Teal 500
                    600: '#0d9488', // Teal 600
                },
                secondary: {
                    400: '#f472b6', // Pink 400
                    500: '#ec4899', // Pink 500
                    600: '#db2777', // Pink 600
                },
                accent: {
                    400: '#818cf8', // Indigo 400
                    500: '#6366f1', // Indigo 500
                    600: '#4f46e5', // Indigo 600
                },
                success: {
                    400: '#4ade80', // Green 400
                    500: '#22c55e', // Green 500
                    600: '#16a34a', // Green 600
                },
                warning: {
                    400: '#fbbf24', // Amber 400
                    500: '#f59e0b', // Amber 500
                    600: '#d97706', // Amber 600
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Poppins', 'sans-serif'],
                mono: ['Space Grotesk', 'monospace'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                'slide-right': 'slideRight 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                'float': 'float 6s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 2s infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideRight: {
                    '0%': { transform: 'translateX(-20px)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 15px rgba(45, 212, 191, 0.2)' },
                    '50%': { boxShadow: '0 0 25px rgba(45, 212, 191, 0.6)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '200% 0' },
                    '100%': { backgroundPosition: '-200% 0' },
                },
            },
        },
    },
    plugins: [],
}
