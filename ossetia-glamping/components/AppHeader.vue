<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-700',
      scrolled
        ? 'bg-ink/90 backdrop-blur-md border-b border-bone/5 py-4'
        : 'bg-transparent py-7',
    ]"
  >
    <div class="max-w-[1400px] mx-auto px-5 lg:px-12 flex items-center justify-between">
      <NuxtLink to="/" class="flex items-baseline gap-2 group" aria-label="На главную">
        <span class="font-display text-xl md:text-2xl text-bone group-hover:text-copper transition-colors duration-300">
          Высота
        </span>
        <span class="font-display text-xl md:text-2xl text-copper">2400</span>
      </NuxtLink>

      <nav class="hidden md:flex items-center gap-10">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="font-sans text-xs tracking-widest uppercase text-bone/60 hover:text-copper transition-colors duration-300 relative group"
        >
          {{ link.label }}
          <span class="absolute -bottom-1 left-0 w-0 h-px bg-copper transition-all duration-300 group-hover:w-full" />
        </NuxtLink>
      </nav>

      <NuxtLink to="/booking" class="btn-copper !py-3 !px-6 text-xs">
        Забронировать
      </NuxtLink>
    </div>
  </header>
</template>

<script setup lang="ts">
// Инициализация от реальной позиции скролла, чтобы шапка была корректной
// сразу после клиентской навигации (см. фикс в остальных демо).
const scrolled = ref(import.meta.client ? window.scrollY > 60 : false)

const navLinks = [
  { to: '/', label: 'Главная' },
  { to: '/#houses', label: 'Дома' },
  { to: '/booking', label: 'Бронирование' },
]

onMounted(() => {
  const handleScroll = () => { scrolled.value = window.scrollY > 60 }
  window.addEventListener('scroll', handleScroll, { passive: true })
  onUnmounted(() => window.removeEventListener('scroll', handleScroll))
})
</script>
