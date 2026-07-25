import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [],
  theme: {
    extend: {
      colors: {
        ink: '#0E100E',        // почти чёрный с зелёным подтоном — фон
        coal: '#161915',       // карточки/секции
        bone: '#ECE9E2',       // основной светлый текст
        fog: '#8E8B83',        // приглушённый текст
        copper: '#C87E4F',     // акцент — медь
        'copper-light': '#DFA678',
        moss: '#3E4A3D',       // глубокий зелёный для деталей
      },
      fontFamily: {
        display: ['Prata', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        ultra: '0.35em',
      },
      keyframes: {
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'slow-zoom': 'slowZoom 18s ease-out forwards',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
}
