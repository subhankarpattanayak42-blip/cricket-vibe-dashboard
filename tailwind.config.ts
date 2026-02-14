import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
            colors: {
                cricketGreen: "#2ecc71",
                cricketDark: "#0b3d0b",
                vibeGood: "#2ecc71",
                vibeBad: "#e74c3c",
                vibeNeutral: "#f1c40f",
            }
        },
    },
    plugins: [],
};
export default config;
