/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    base: '#0B0E14',
                    surface: '#151B25',
                    'surface-hover': '#1E2736',
                },
                text: {
                    primary: '#F8FAFC',
                    secondary: '#94A3B8',
                    muted: '#475569',
                },
                data: {
                    good: '#4ADE80',
                    bad: '#F87171',
                    highvol: '#F59E0B',
                },
                brand: {
                    primary: '#3B82F6',
                    accent: '#6366F1',
                },
                nba: {
                    red: '#C9082A',
                    blue: '#17408B',
                    navy: '#0C2340',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            borderRadius: {
                sm: '8px',
                md: '12px',
                full: '999px',
            }
        },
    },
    plugins: [],
}
