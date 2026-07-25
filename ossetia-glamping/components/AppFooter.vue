<template>
  <footer class="border-t border-bone/5 bg-ink">
    <div class="max-w-[1400px] mx-auto px-5 lg:px-12 pt-20 pb-12">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div class="md:col-span-5">
          <div class="flex items-baseline gap-2 mb-6">
            <span class="font-display text-3xl text-bone">Высота</span>
            <span class="font-display text-3xl text-copper">2400</span>
          </div>
          <p class="font-sans text-sm font-light text-fog max-w-xs leading-relaxed">
            Глэмпинг над облаками. Купола и шале на высоте 2400 метров — тишина, ледник и звёзды без фильтров.
          </p>
        </div>

        <div class="md:col-span-3 md:col-start-7">
          <h4 class="font-sans text-xs tracking-ultra uppercase text-fog/70 mb-6">Навигация</h4>
          <nav class="flex flex-col gap-3">
            <NuxtLink to="/" class="font-sans text-sm font-light text-fog hover:text-copper transition-colors duration-300">Главная</NuxtLink>
            <NuxtLink to="/#houses" class="font-sans text-sm font-light text-fog hover:text-copper transition-colors duration-300">Дома</NuxtLink>
            <NuxtLink to="/booking" class="font-sans text-sm font-light text-fog hover:text-copper transition-colors duration-300">Бронирование</NuxtLink>
          </nav>
        </div>

        <div class="md:col-span-3">
          <h4 class="font-sans text-xs tracking-ultra uppercase text-fog/70 mb-6">Контакты</h4>
          <div class="flex flex-col gap-3">
            <a href="tel:+79280000000" class="font-sans text-sm font-light text-fog hover:text-copper transition-colors duration-300">
              +7 (928) 000-00-00
            </a>
            <a href="mailto:stay@vysota2400.example" class="font-sans text-sm font-light text-fog hover:text-copper transition-colors duration-300">
              stay@vysota2400.example
            </a>
            <p class="font-sans text-sm font-light text-fog/60">Горы Кавказа, 2400 м</p>
          </div>
        </div>
      </div>

      <div class="border-t border-bone/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <p class="font-sans text-xs text-fog/50">
          © {{ new Date().getFullYear() }} Высота 2400. Демонстрационный сайт, названия и контакты вымышленные.
        </p>
        <p class="font-sans text-xs text-fog/50">Кавказ · 2400 м над уровнем моря</p>
      </div>
    </div>
  </footer>
</template>
