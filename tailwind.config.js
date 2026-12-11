/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx}",
  ],
  plugins: [],

  theme: {
    extend: {
      colors: {
        // Accent
        "accent-primary": "var(--accent-cta-btn--primary)",
        "accent-secondary": "var(--accent-secondary)",

        // Surface
        surface: "var(--surface)",
        "surface-10": "var(--surface-10)",
        "surface-25": "var(--surface-25)",
        "surface-50": "var(--surface-50)",
        "surface-75": "var(--surface-75)",
        "surface-95": "var(--surface-95)",

        // Elevated
        elevated: "var(--elevated)",
        "elevated-10": "var(--elevated-10)",
        "elevated-25": "var(--elevated-25)",
        "elevated-50": "var(--elevated-50)",
        "elevated-75": "var(--elevated-75)",
        "elevated-95": "var(--elevated-95)",

        // Elevated 2
        "elevated-2": "var(--elevated-2)",
        "elevated-2-10": "var(--elevated-2-10)",
        "elevated-2-25": "var(--elevated-2-25)",
        "elevated-2-50": "var(--elevated-2-50)",
        "elevated-2-75": "var(--elevated-2-75)",
        "elevated-2-95": "var(--elevated-2-95)",

        // Elevated 3
        "elevated-3": "var(--elevated-3)",
        "elevated-3-10": "var(--elevated-3-10)",
        "elevated-3-25": "var(--elevated-3-25)",
        "elevated-3-50": "var(--elevated-3-50)",
        "elevated-3-75": "var(--elevated-3-75)",
        "elevated-3-95": "var(--elevated-3-95)",

        // Elevated 4
        "elevated-4": "var(--elevated-4)",
        "elevated-4-10": "var(--elevated-4-10)",
        "elevated-4-25": "var(--elevated-4-25)",
        "elevated-4-50": "var(--elevated-4-50)",
        "elevated-4-75": "var(--elevated-4-75)",
        "elevated-4-95": "var(--elevated-4-95)",

        // Other
        "elevated-hover": "var(--elevated-hover)",

        "cta-primary": "var(--color-cta-btn--primary)",
        secondary: "var(--color-secondary)",

        primary: "var(--colour-primary)",
        "primary-alt": "var(--colour-secondary)",
        muted: "var(--colour-muted)",

        // White
        "white-05": "var(--white-muted-05)",
        "white-10": "var(--white-muted-10)",
        "white-25": "var(--white-muted-25)",
        "white-45": "var(--white-muted-45)",
        "white-65": "var(--white-muted-65)",
        "white-75": "var(--white-muted-75)",
        "white-85": "var(--white-muted-85)",

        // Black
        "black-05": "var(--black-muted-05)",
        "black-10": "var(--black-muted-10)",
        "black-25": "var(--black-muted-25)",
        "black-45": "var(--black-muted-45)",
        "black-65": "var(--black-muted-65)",
        "black-75": "var(--black-muted-75)",
        "black-85": "var(--black-muted-85)",
      },

      backgroundImage: {
        simsav: "var(--simsav-gradient)",
        "dotted-surface": "var(--bg-dotted-surface)",
        "dotted-elevated": "var(--bg-dotted-elevated)",
      },

      fontSize: {
        heading: "var(--heading)",
      },
    },
  },
}
