export default defineNuxtConfig({
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  nitro: {
    preset: 'github-pages',
  },
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/ossetia-tours/',
    buildAssetsDir: '/_nuxt/',
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Дикий Кавказ — джип-туры и треккинг по Осетии',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Дикий Кавказ — авторские джип-туры, треккинг и экспедиции по Северной Осетии. Цей, Дигория, Даргавс, Мидаграбинские водопады. Малые группы, опытные гиды.',
        },
        { property: 'og:title', content: 'Дикий Кавказ — джип-туры по Осетии' },
        {
          property: 'og:description',
          content: 'Авторские туры по горам Северной Осетии. Малые группы, внедорожники, опытные гиды.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200&h=630&fit=crop&q=80' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:locale', content: 'ru_RU' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%2316222E'/><path d='M5 25l7-13 4 7 3-5 8 11z' fill='%23E0863C'/></svg>" },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap',
        },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  typescript: { strict: true },
  compatibilityDate: '2024-11-01',
})
