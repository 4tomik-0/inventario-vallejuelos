/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ["Outfit", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        primary: "#00FFFF",      // Turquesa brillante
        secondary: "#9C27B0",    // Magenta moderno
        accent: "#FFB800",       // Dorado suave
        darkbg: "#0A1128",       // Azul oscuro profundo
        glass: "rgba(255, 255, 255, 0.05)", // Fondo translúcido
      },
      boxShadow: {
        glow: "0 0 25px rgba(0, 255, 255, 0.3)", // efecto luminoso suave
        soft: "0 8px 30px rgba(0, 0, 0, 0.25)",   // sombra difusa general
      },
      backdropBlur: {
        xs: "2px",
        sm: "6px",
        md: "10px",
        xl: "20px",
      },
      backgroundImage: {
        "gradient-glass": "linear-gradient(135deg, rgba(10,17,40,0.9), rgba(60,15,80,0.8))",
        "gradient-pro": "linear-gradient(135deg, #00FFFF 0%, #9C27B0 100%)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      transitionDuration: {
        400: "400ms",
      },
    },
  },
  plugins: [],
};


