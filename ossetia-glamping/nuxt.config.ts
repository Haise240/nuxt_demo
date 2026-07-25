export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  nitro: {
    preset: 'github-pages',
  },
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/ossetia-glamping/',
    buildAssetsDir: '/_nuxt/',
    head: {
      title: 'Высота 2400 — глэмпинг над облаками',
      htmlAttrs: { lang: 'ru' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Высота 2400 — премиальный глэмпинг в горах Кавказа. Купола с панорамными окнами, собственная кухня и тишина на высоте птичьего полёта. Онлайн-бронирование.',
        },
        { property: 'og:title', content: 'Высота 2400 — глэмпинг над облаками' },
        {
          property: 'og:description',
          content: 'Купола с панорамными окнами на высоте 2400 метров. Забронируйте даты онлайн.',
        },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Prata&family=Inter:wght@300;400;500;600&display=swap',
        },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  typescript: { strict: true },
  compatibilityDate: '2024-11-01',
})
