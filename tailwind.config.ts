/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./App.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}"
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1a1a2e",
                accent: "#00c6a7",
                secondary: "#0077b6",
                surface: "#f0f0eb",
            },
            fontFamily: {
                sans: ["System"],
            },
        },
    },
    plugins: [],
};