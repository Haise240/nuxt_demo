<template>
  <div>
    <!-- ============ HERO ============ -->
    <section class="relative h-[100dvh] min-h-[640px] overflow-hidden flex items-end">
      <div class="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1920&q=85"
          alt="Горы на закате"
          class="w-full h-full object-cover animate-slow-zoom"
          loading="eager"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
      </div>

      <div class="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-12 pb-24 lg:pb-32 w-full">
        <p class="eyebrow mb-8 opacity-0 animate-[fadeIn_1s_ease_0.3s_forwards]">
          Глэмпинг · Кавказ · 2400 метров
        </p>
        <h1 class="display-xl text-bone max-w-5xl opacity-0 animate-[fadeUp_1.1s_cubic-bezier(0.19,1,0.22,1)_0.5s_forwards]">
          Выше <em class="text-copper not-italic">облаков</em> —<br />
          только вы
        </h1>
        <div class="flex flex-col sm:flex-row gap-10 sm:items-end justify-between mt-12">
          <p class="font-sans text-base lg:text-lg font-light text-bone/70 max-w-md leading-relaxed opacity-0 animate-[fadeUp_1s_cubic-bezier(0.19,1,0.22,1)_0.8s_forwards]">
            Купола с панорамными окнами и шале на краю моренной гряды. Ледник по утрам, Млечный Путь по ночам.
          </p>
          <NuxtLink to="/booking" class="btn-copper shrink-0 opacity-0 animate-[fadeUp_1s_cubic-bezier(0.19,1,0.22,1)_1s_forwards]">
            Выбрать даты
          </NuxtLink>
        </div>
      </div>

      <!-- Индикатор скролла -->
      <div class="absolute right-8 bottom-10 hidden lg:flex flex-col items-center gap-3 opacity-0 animate-[fadeIn_1s_ease_1.4s_forwards]">
        <div class="w-px h-16 bg-gradient-to-b from-copper to-transparent animate-pulse" />
      </div>
    </section>

    <!-- ============ Бегущая строка ============ -->
    <div class="border-y border-bone/5 py-5 overflow-hidden bg-coal">
      <div class="flex whitespace-nowrap animate-marquee">
        <span v-for="i in 2" :key="i" class="font-display text-lg text-fog/40 shrink-0">
          <span v-for="(item, j) in marquee" :key="j" class="mx-8">
            {{ item }} <span class="text-copper mx-8">·</span>
          </span>
        </span>
      </div>
    </div>

    <!-- ============ Манифест ============ -->
    <section class="max-w-[1400px] mx-auto px-5 lg:px-12 py-28 lg:py-40">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-14">
        <div class="lg:col-span-4 reveal">
          <p class="eyebrow">Место</p>
        </div>
        <div class="lg:col-span-8">
          <h2 class="display-lg text-bone reveal">
            Здесь нет соседей, дорог и связи 4G.
            <span class="text-fog">Есть ледник, восемь куполов и повар, который знает всех гостей по имени.</span>
          </h2>
          <div class="grid grid-cols-3 gap-8 mt-16 max-w-lg">
            <div v-for="(s, i) in stats" :key="s.label" :class="['reveal', `reveal-delay-${i + 1}`]">
              <div class="font-display text-4xl lg:text-5xl text-copper">{{ s.value }}</div>
              <div class="font-sans text-xs tracking-widest uppercase text-fog mt-2">{{ s.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ Дома ============ -->
    <section id="houses" class="max-w-[1400px] mx-auto px-5 lg:px-12 pb-28 lg:pb-40">
      <div class="flex items-end justify-between mb-14 reveal">
        <div>
          <p class="eyebrow mb-4">Дома</p>
          <h2 class="display-lg text-bone">Три способа<br />ночевать на высоте</h2>
        </div>
        <p class="hidden md:block font-sans text-sm text-fog max-w-[220px] text-right leading-relaxed">
          Все дома с завтраком, печью и видом, ради которого сюда едут
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <NuxtLink
          v-for="(house, i) in houses"
          :key="house.id"
          :to="`/houses/${house.slug}`"
          :class="['group relative overflow-hidden bg-coal reveal', `reveal-delay-${i}`, i === 1 ? 'md:mt-16' : '']"
        >
          <div class="aspect-[3/4] overflow-hidden">
            <img
              :src="house.cover"
              :alt="house.name"
              class="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          </div>
          <div class="absolute bottom-0 left-0 right-0 p-7">
            <p class="font-sans text-xs tracking-widest uppercase text-copper mb-2">{{ house.view }}</p>
            <h3 class="font-display text-2xl text-bone mb-1 group-hover:text-copper transition-colors duration-300">
              {{ house.name }}
            </h3>
            <div class="flex items-baseline justify-between">
              <p class="font-sans text-sm text-fog">{{ house.guests }} гостя · {{ house.area }} м²</p>
              <p class="font-display text-lg text-bone">{{ formatPrice(house.price) }} ₽<span class="font-sans text-xs text-fog"> / ночь</span></p>
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- ============ Панорамная вставка ============ -->
    <section class="relative h-[70vh] min-h-[420px] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1464207687429-7505649dae38?w=1920&q=85"
        alt="Звёздное небо над горами"
        class="w-full h-full object-cover"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-ink/45 flex items-center justify-center">
        <div class="text-center px-6 reveal">
          <p class="eyebrow mb-6">Зона тёмного неба</p>
          <h2 class="display-lg text-bone max-w-3xl">
            Ни одного фонаря<br />на 40 километров вокруг
          </h2>
        </div>
      </div>
    </section>

    <!-- ============ Опыт ============ -->
    <section class="max-w-[1400px] mx-auto px-5 lg:px-12 py-28 lg:py-40">
      <p class="eyebrow mb-4 reveal">Опыт</p>
      <h2 class="display-lg text-bone mb-16 reveal">Что входит в каждую ночь</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-bone/5">
        <div
          v-for="(exp, i) in experience"
          :key="exp.title"
          :class="['bg-ink p-8 lg:p-10 group hover:bg-coal transition-colors duration-500 reveal', `reveal-delay-${i % 4}`]"
        >
          <div class="font-display text-4xl text-copper/25 group-hover:text-copper transition-colors duration-500 mb-8">
            {{ String(i + 1).padStart(2, '0') }}
          </div>
          <h3 class="font-display text-xl text-bone mb-3">{{ exp.title }}</h3>
          <p class="font-sans text-sm font-light text-fog leading-relaxed">{{ exp.text }}</p>
        </div>
      </div>
    </section>

    <!-- ============ Галерея ============ -->
    <section class="pb-28 lg:pb-40">
      <div class="max-w-[1400px] mx-auto px-5 lg:px-12 mb-10 reveal">
        <p class="eyebrow mb-4">Галерея</p>
        <h2 class="display-lg text-bone">Прокрутите горизонт</h2>
      </div>
      <div class="snap-gallery px-5 lg:px-12">
        <div
          v-for="(img, i) in galleryImages"
          :key="i"
          class="w-[80vw] md:w-[46vw] lg:w-[36vw] aspect-[4/3] overflow-hidden group"
        >
          <img
            :src="img.src"
            :alt="img.alt"
            class="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <!-- ============ CTA ============ -->
    <section class="border-t border-bone/5">
      <div class="max-w-[1400px] mx-auto px-5 lg:px-12 py-28 lg:py-36 text-center">
        <p class="eyebrow mb-6 reveal">Свободные даты уходят быстро</p>
        <h2 class="display-lg text-bone mb-12 reveal">
          Одна ночь здесь<br />стоит месяца отпуска
        </h2>
        <NuxtLink to="/booking" class="btn-copper reveal">Проверить даты</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Высота 2400 — глэмпинг над облаками' })

const { getHouses } = useHouses()
const houses = getHouses()

useReveal()

const marquee = [
  'Высота 2400',
  'Купола с панорамой ледника',
  'Зона тёмного неба',
  'Свой шеф-повар',
  'Трансфер на снегоходах',
  'Только 8 домов',
]

const stats = [
  { value: '8', label: 'Домов' },
  { value: '2400', label: 'Метров высоты' },
  { value: '0', label: 'Соседей' },
]

const experience = [
  {
    title: 'Завтрак к куполу',
    text: 'Корзину с горячим завтраком привозят к вашей двери на электрокаре — к времени, которое вы назвали с вечера.',
  },
  {
    title: 'Ужин от шефа',
    text: 'Сет из пяти блюд из местных продуктов: сыры горных ферм, форель, дичь. Меню меняется каждый день.',
  },
  {
    title: 'Баня на дровах',
    text: 'Баня стоит на краю обрыва: из парной — в купель с ледниковой водой, и обратно. Бронируется на приватные часы.',
  },
  {
    title: 'Маршруты без толп',
    text: 'Гид ведёт к водопадам и озёрам, куда не доходят группы. Пешком, на снегоходах или верхом.',
  },
]

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?w=1400&q=80', alt: 'Купол в горах' },
  { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1400&q=80', alt: 'Туман в долине' },
  { src: 'https://images.unsplash.com/photo-1478827536114-da961b7f86d2?w=1400&q=80', alt: 'Интерьер купола' },
  { src: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=1400&q=80', alt: 'Шале на закате' },
  { src: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1400&q=80', alt: 'Млечный путь' },
]

function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU').format(price)
}
</script>
