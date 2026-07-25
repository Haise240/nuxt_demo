<template>
  <div v-if="house">
    <!-- Hero -->
    <section class="relative h-[85vh] min-h-[560px] overflow-hidden flex items-end">
      <img
        :src="house.cover"
        :alt="house.name"
        class="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
      <div class="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-12 pb-20 w-full">
        <nav class="flex items-center gap-2 mb-8">
          <NuxtLink to="/#houses" class="font-sans text-xs text-fog hover:text-copper transition-colors tracking-widest uppercase">
            Дома
          </NuxtLink>
          <span class="text-fog/40">·</span>
          <span class="font-sans text-xs text-bone/50 tracking-widest uppercase">{{ house.name }}</span>
        </nav>
        <p class="eyebrow mb-4">{{ house.view }}</p>
        <h1 class="display-xl text-bone">{{ house.name }}</h1>
        <p class="font-display italic text-xl lg:text-2xl text-fog mt-4">{{ house.tagline }}</p>
      </div>
    </section>

    <!-- Content -->
    <section class="max-w-[1400px] mx-auto px-5 lg:px-12 py-20 lg:py-28">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div class="lg:col-span-7">
          <!-- Чипы -->
          <div class="flex flex-wrap gap-3 mb-12 reveal">
            <div class="border border-bone/10 px-5 py-2.5 font-sans text-xs text-bone/70">{{ house.guests }} гостя</div>
            <div class="border border-bone/10 px-5 py-2.5 font-sans text-xs text-bone/70">{{ house.area }} м²</div>
            <div class="border border-bone/10 px-5 py-2.5 font-sans text-xs text-bone/70">{{ house.view }}</div>
          </div>

          <div class="mb-14 reveal">
            <h2 class="font-display text-2xl text-bone mb-5">О доме</h2>
            <p class="font-sans text-sm lg:text-base font-light text-fog leading-relaxed">{{ house.description }}</p>
          </div>

          <div class="mb-14 reveal">
            <h2 class="font-display text-2xl text-bone mb-7">Что внутри</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-px bg-bone/5">
              <div v-for="f in house.features" :key="f" class="bg-ink px-5 py-4 flex items-center gap-3">
                <div class="w-1 h-1 bg-copper rounded-full shrink-0" />
                <span class="font-sans text-sm font-light text-bone/80">{{ f }}</span>
              </div>
            </div>
          </div>

          <!-- Галерея -->
          <div class="grid grid-cols-2 gap-3 reveal">
            <div
              v-for="(img, i) in house.gallery.slice(1)"
              :key="i"
              class="aspect-[4/3] overflow-hidden group"
            >
              <img
                :src="img"
                :alt="`${house.name} — фото ${i + 2}`"
                class="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <!-- Sticky-бронь -->
        <div class="lg:col-span-4 lg:col-start-9 self-start">
          <div class="sticky top-28 bg-coal border border-bone/5 p-8 lg:p-10">
            <div class="flex items-baseline gap-2 mb-1">
              <span class="font-display text-4xl text-bone">{{ formatPrice(house.price) }} ₽</span>
            </div>
            <p class="font-sans text-xs text-fog tracking-widest uppercase mb-8">за ночь · завтрак включён</p>
            <div class="w-full h-px bg-bone/5 mb-8" />
            <NuxtLink :to="`/booking?house=${house.slug}`" class="btn-copper w-full text-center block">
              Выбрать даты
            </NuxtLink>
            <p class="font-sans text-xs text-fog/60 text-center mt-5 leading-relaxed">
              Календарь занятости и расчёт стоимости — на следующем шаге
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="pt-48 pb-32 text-center">
    <p class="eyebrow mb-4">Ошибка</p>
    <h1 class="display-lg text-bone mb-10">Дом не найден</h1>
    <NuxtLink to="/#houses" class="btn-copper">Все дома</NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { getHouseBySlug } = useHouses()
const house = getHouseBySlug(route.params.slug as string)

useHead({ title: house ? `${house.name} — Высота 2400` : 'Дом не найден' })

useReveal()

function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU').format(price)
}
</script>
