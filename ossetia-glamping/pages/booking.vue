<template>
  <div>
    <!-- Header -->
    <section class="pt-40 pb-16 max-w-[1400px] mx-auto px-5 lg:px-12">
      <p class="eyebrow mb-4">Бронирование</p>
      <h1 class="display-lg text-bone">Выберите дом и даты</h1>
    </section>

    <section class="max-w-[1400px] mx-auto px-5 lg:px-12 pb-28">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <!-- Левая колонка: выбор дома + календарь -->
        <div class="lg:col-span-7">
          <!-- Выбор дома -->
          <div class="mb-12">
            <p class="font-sans text-xs tracking-ultra uppercase text-fog mb-5">Дом</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                v-for="h in houses"
                :key="h.id"
                type="button"
                :class="[
                  'text-left p-5 border transition-all duration-300',
                  selectedHouse.id === h.id
                    ? 'border-copper bg-coal'
                    : 'border-bone/10 hover:border-bone/30',
                ]"
                @click="selectHouse(h)"
              >
                <div class="aspect-[16/10] overflow-hidden mb-4">
                  <img :src="h.cover" :alt="h.name" class="w-full h-full object-cover" loading="lazy" />
                </div>
                <div class="font-display text-base text-bone leading-tight">{{ h.name }}</div>
                <div class="font-sans text-xs text-fog mt-1">{{ formatPrice(h.price) }} ₽ / ночь</div>
              </button>
            </div>
          </div>

          <!-- Календарь: только на клиенте, чтобы «сегодня» не расходилось с моментом сборки -->
          <p class="font-sans text-xs tracking-ultra uppercase text-fog mb-5">Даты</p>
          <ClientOnly>
            <BookingCalendar
              :key="selectedHouse.id"
              :house-id="selectedHouse.id"
              :check-in="checkIn"
              :check-out="checkOut"
              @update:check-in="checkIn = $event"
              @update:check-out="checkOut = $event"
            />
            <template #fallback>
              <div class="h-96 bg-coal animate-pulse" />
            </template>
          </ClientOnly>
        </div>

        <!-- Правая колонка: итог + форма -->
        <div class="lg:col-span-4 lg:col-start-9 self-start">
          <div class="sticky top-28 bg-coal border border-bone/5 p-8 lg:p-10">
            <Transition name="fade" mode="out-in">
              <div v-if="!submitted" key="form">
                <h2 class="font-display text-2xl text-bone mb-6">Ваша бронь</h2>

                <!-- Сводка -->
                <div class="space-y-3 pb-6 mb-6 border-b border-bone/5">
                  <div class="flex justify-between font-sans text-sm">
                    <span class="text-fog">Дом</span>
                    <span class="text-bone text-right">{{ selectedHouse.name }}</span>
                  </div>
                  <div class="flex justify-between font-sans text-sm">
                    <span class="text-fog">Даты</span>
                    <span class="text-bone">{{ datesLabel }}</span>
                  </div>
                  <div class="flex justify-between font-sans text-sm">
                    <span class="text-fog">Ночей</span>
                    <span class="text-bone">{{ nights || '—' }}</span>
                  </div>
                  <div v-if="nights" class="flex justify-between font-sans text-sm">
                    <span class="text-fog">{{ formatPrice(selectedHouse.price) }} ₽ × {{ nights }}</span>
                    <span class="font-display text-xl text-copper">{{ formatPrice(total) }} ₽</span>
                  </div>
                </div>

                <!-- Форма -->
                <form class="space-y-7" novalidate @submit.prevent="handleSubmit">
                  <div class="relative">
                    <input v-model="form.name" type="text" autocomplete="name" required class="input-dark peer" placeholder=" " />
                    <label class="floating-label">Ваше имя *</label>
                    <p v-if="errors.name" class="mt-1 font-sans text-xs text-red-400">{{ errors.name }}</p>
                  </div>
                  <div class="relative">
                    <input v-model="form.phone" type="tel" autocomplete="tel" required class="input-dark peer" placeholder=" " />
                    <label class="floating-label">Телефон *</label>
                    <p v-if="errors.phone" class="mt-1 font-sans text-xs text-red-400">{{ errors.phone }}</p>
                  </div>
                  <div class="relative">
                    <textarea v-model="form.message" rows="2" class="input-dark peer resize-none" placeholder=" " />
                    <label class="floating-label">Пожелания</label>
                  </div>

                  <p v-if="dateError" class="font-sans text-xs text-red-400">{{ dateError }}</p>
                  <p v-if="apiError" class="font-sans text-xs text-red-400">{{ apiError }}</p>

                  <button
                    type="submit"
                    :disabled="isLoading"
                    :class="['btn-copper w-full text-center', isLoading ? 'opacity-70 cursor-wait' : '']"
                  >
                    <span v-if="!isLoading">Отправить заявку</span>
                    <span v-else>Отправляем...</span>
                  </button>
                  <p class="font-sans text-xs text-fog/60 text-center leading-relaxed">
                    Нажимая кнопку, вы соглашаетесь с обработкой персональных данных. Оплата — после подтверждения брони.
                  </p>
                </form>
              </div>

              <div v-else key="success" class="py-12 text-center">
                <div class="w-16 h-16 border border-copper flex items-center justify-center mx-auto mb-6">
                  <svg class="w-6 h-6 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="1.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 class="font-display text-2xl text-bone mb-3">Заявка отправлена</h3>
                <p class="font-sans text-sm text-fog font-light leading-relaxed">
                  Подтвердим бронь и пришлём ссылку на оплату в течение часа.
                </p>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Бронирование — Высота 2400' })

const route = useRoute()
const { getHouses, getHouseBySlug } = useHouses()
const houses = getHouses()

const initial = getHouseBySlug(String(route.query.house || '')) || houses[0]
const selectedHouse = ref(initial)

const checkIn = ref<Date | null>(null)
const checkOut = ref<Date | null>(null)
const dateError = ref('')

function selectHouse(h: (typeof houses)[number]) {
  selectedHouse.value = h
  // Занятость у каждого дома своя — выбранные даты сбрасываем
  checkIn.value = null
  checkOut.value = null
}

const nights = computed(() => {
  if (!checkIn.value || !checkOut.value) return 0
  return Math.round((checkOut.value.getTime() - checkIn.value.getTime()) / 86400000)
})

const total = computed(() => nights.value * selectedHouse.value.price)

const datesLabel = computed(() => {
  if (!checkIn.value) return '—'
  const fmt = (d: Date) => d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
  return checkOut.value ? `${fmt(checkIn.value)} — ${fmt(checkOut.value)}` : `${fmt(checkIn.value)} — ?`
})

const { submitBooking, isLoading, error: apiError } = useApi()
const form = reactive({ name: '', phone: '', message: '' })
const errors = reactive({ name: '', phone: '' })
const submitted = ref(false)

function validate(): boolean {
  errors.name = ''
  errors.phone = ''
  dateError.value = ''
  if (!form.name.trim()) errors.name = 'Укажите ваше имя'
  if (!form.phone.trim()) {
    errors.phone = 'Укажите номер телефона'
  } else if (!/^[\d\s\+\-\(\)]{7,}$/.test(form.phone)) {
    errors.phone = 'Введите корректный номер'
  }
  if (!checkIn.value || !checkOut.value) dateError.value = 'Выберите даты заезда и выезда в календаре'
  return !errors.name && !errors.phone && !dateError.value
}

async function handleSubmit() {
  if (!validate()) return
  const iso = (d: Date | null) => (d ? d.toISOString().split('T')[0] : undefined)
  const result = await submitBooking({
    name: form.name,
    phone: form.phone,
    message: form.message,
    houseName: selectedHouse.value.name,
    checkIn: iso(checkIn.value),
    checkOut: iso(checkOut.value),
  })
  if (result.success) submitted.value = true
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU').format(price)
}
</script>

<style scoped>
.floating-label {
  @apply absolute left-0 -top-3.5 font-sans text-xs tracking-widest uppercase text-fog transition-all duration-300
         peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-fog/50 peer-placeholder-shown:tracking-normal
         peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-copper peer-focus:tracking-widest;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
