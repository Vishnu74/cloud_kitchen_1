/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    red: '#a00a20',
                    darkred: '#690514',
                    gold: '#ffbd23',
                    cream: '#ece4e0',
                    dark: '#121212',
                },
            },
            fontFamily: {
                heading: ['"Source Sans Pro"', 'sans-serif'],
                script: ['"Herr Von Muellerhoff"', 'serif'],
                sans: [
                    'ui-sans-serif',
                    'system-ui',
                    '-apple-system',
                    'Segoe UI',
                    'Roboto',
                    'Helvetica Neue',
                    'Arial',
                    'Noto Sans',
                    'sans-serif',
                ],
            },
            maxWidth: {
                site: '1250px',
            },
            keyframes: {
                bgscroll: {
                    from: { backgroundPosition: '0 0' },
                    to: { backgroundPosition: '-9999px 0' },
                },
            },
            animation: {
                bgscroll: 'bgscroll 750s infinite linear',
            },
        },
    },
    plugins: [],
}
