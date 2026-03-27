/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "./public/pages/**/*.html",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        /* GOINFRA / Governo de Goiás — identidade oficial */
        "brand-primary":              "#00B140",
        "brand-primary-dark":           "#0D8A38",
        "brand-primary-light":          "#1FB141",
        "brand-secondary":              "#2D4B9B",
        "brand-secondary-dark":         "#1E3770",
        "brand-gold":                   "#FDE100",
        "brand-blue":                   "#2D4B9B",
        "text-primary":                 "#1A202C",
        "text-secondary":               "#4A5568",
        "neutral-300":                  "#E2E8F0",
        "background-light":             "#f4fbf7",
        "background-dark":              "#0a0a0a",
        "surface-background-light":   "#f4fbf7",
        "surface-background-dark":      "#0a0f0c",
        "surface-text-dark":            "#FFFFFF",
        "primary":                      "#00B140",
        "secondary":                    "#2D4B9B",
        "gold":                         "#FDE100",
      },
      spacing: {
        'xxs': '4px',
        'xs':  '8px',
        'sm':  '16px',
        'md':  '24px',
        'lg':  '32px',
      },
      fontFamily: {
        "display": ["Inter", "Arial", "sans-serif"],
        "body":    ["Inter", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
};
