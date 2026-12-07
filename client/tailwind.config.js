/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#2f6b3a",
                "primary-dark": "#24542d",
                "background-light": "#f5f1e8",
                "background-dark": "#1c211c",
                "surface-light": "#fffdf7",
                "surface-dark": "#252c25", // Unified surface dark color
                "text-main": "#1f2a1f", // Authentications text-main
                "text-main-light": "#111812", // Upload page text-main-light
                "text-main-dark": "#e0e6e1", // Upload page text-main-dark
                "text-light": "#5b6b5c", // Auth text-light
                "text-secondary-light": "#618965", // Upload text-secondary-light
                "text-secondary-dark": "#9ab09c", // Upload text-secondary-dark
                "border-light": "#d9d2c2",
                "border-dark": "#3a423a",
                "text-primary-light": "#111812", // Landing page compat
                "text-primary-dark": "#f0f4f0",  // Landing page compat
            },
            fontFamily: {
                "display": ["Source Serif 4", "Georgia", "serif"],
                "sans": ["Inter", "system-ui", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.375rem",
                "xl": "0.5rem",
                "full": "9999px"
            },
        },
    },
    plugins: [],
}
