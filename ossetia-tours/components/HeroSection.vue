<template>
  <section class="relative h-[100dvh] min-h-[600px] flex items-end overflow-hidden">
    <div class="absolute inset-0">
      <img :src="image" :alt="title" class="w-full h-full object-cover" loading="eager" />
      <div class="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
      <div class="absolute inset-0 bg-gradient-to-r from-night/70 via-transparent to-transparent" />
    </div>

    <div class="absolute inset-0 bg-grain opacity-30 mix-blend-overlay pointer-events-none" />

    <div class="absolute right-8 bottom-8 hidden lg:flex flex-col items-center gap-3">
      <span class="font-sans text-xs tracking-ultra uppercase text-sand-400 rotate-90 origin-center">Маршруты</span>
      <div class="w-px h-16 bg-gradient-to-b from-sand-400 to-transparent animate-pulse" />
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-20 lg:pb-28 w-full">
      <div class="max-w-3xl">
        <div class="flex items-center gap-4 mb-8 opacity-0 animate-[fadeIn_0.8s_ease_0.2s_forwards]">
          <div class="w-12 h-px bg-amber" />
          <span class="section-label !mb-0 !text-amber">
            {{ label || 'Джип-туры · Северная Осетия' }}
          </span>
        </div>

        <h1 class="font-display text-5xl sm:text-6xl lg:text-8xl xl:text-8xl font-bold text-white leading-none tracking-tight mb-8 opacity-0 animate-[fadeUp_1s_cubic-bezier(0.19,1,0.22,1)_0.4s_forwards]">
          {{ title }}
        </h1>

        <p v-if="subtitle" class="font-sans font-light text-base lg:text-lg text-sand-200 max-w-xl leading-relaxed mb-12 opacity-0 animate-[fadeUp_1s_cubic-bezier(0.19,1,0.22,1)_0.6s_forwards]">
          {{ subtitle }}
        </p>

        <div v-if="cta || secondaryCta" class="flex flex-wrap gap-4 opacity-0 animate-[fadeUp_1s_cubic-bezier(0.19,1,0.22,1)_0.8s_forwards]">
          <NuxtLink v-if="cta" :to="cta.to" class="btn-primary">{{ cta.label }}</NuxtLink>
          <NuxtLink
            v-if="secondaryCta"
            :to="secondaryCta.to"
            class="inline-block px-10 py-4 border border-sand-200/40 text-sand-100 font-sans font-semibold text-sm tracking-widest uppercase transition-all duration-500 hover:border-amber hover:text-amber"
          >
            {{ secondaryCta.label }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  image: string
  label?: string
  cta?: { label: string; to: string }
  secondaryCta?: { label: string; to: string }
}>()
</script>
