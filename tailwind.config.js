/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                neon: {
                    cyan: "#00F0FF",
                    pink: "#FF003C",
                    lime: "#39FF14",
                },
                surface: {
                    light: "#F4F4F5",
                    dark: "#0D0D0D", // For dark mode/brand spaces
                },
            },
            fontFamily: {
                header: ["SpaceMono-Regular"],
                body: ["Inter-Regular"],
            },
        },
    },
    plugins: [],
};
