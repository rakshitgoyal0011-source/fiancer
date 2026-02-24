/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "var(--primary-color)",
                    glow: "var(--primary-glow)",
                },
                slate: {
                    50: "#F8FAFC",
                    500: "#64748B",
                    900: "#0F172A",
                },
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                mono: ["JetBrains Mono", "monospace"],
            },
            animation: {
                'liquid-pulse': 'liquidPulse 3s ease-in-out infinite',
            },
            keyframes: {
                liquidPulse: {
                    '0%, 100%': { transform: 'scale(1)', opacity: '1' },
                    '50%': { transform: 'scale(1.05)', opacity: '0.8' },
                }
            }
        },
    },
    plugins: [],
}
