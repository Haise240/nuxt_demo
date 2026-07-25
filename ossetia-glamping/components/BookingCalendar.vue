<template>
  <div>
    <!-- Переключатель месяцев -->
    <div class="flex items-center justify-between mb-6">
      <button
        type="button"
        class="w-10 h-10 border border-bone/10 flex items-center justify-center text-bone/60 hover:border-copper hover:text-copper transition-colors disabled:opacity-30 disabled:pointer-events-none"
        :disabled="!canGoPrev"
        aria-label="Предыдущий месяц"
        @click="shiftMonth(-1)"
      >
        ‹
      </button>
      <div class="font-display text-lg text-bone capitalize">{{ monthTitle }}</div>
      <button
        type="button"
        class="w-10 h-10 border border-bone/10 flex items-center justify-center text-bone/60 hover:border-copper hover:text-copper transition-colors"
        aria-label="Следующий месяц"
        @click="shiftMonth(1)"
      >
        ›
      </button>
    </div>

    <!-- Сетка -->
    <div class="grid grid-cols-7 gap-1 mb-2">
      <div v-for="d in weekdays" :key="d" class="text-center font-sans text-[10px] tracking-widest uppercase text-fog/60 py-2">
        {{ d }}
      </div>
    </div>
    <div class="grid grid-cols-7 gap-1">
      <div v-for="n in leadingBlanks" :key="`b${n}`" />
      <button
        v-for="day in daysInMonth"
        :key="day"
        type="button"
        :disabled="dayDisabled(day)"
        :class="dayClasses(day)"
        @click="pickDay(day)"
      >
        {{ day }}
      </button>
    </div>

    <!-- Легенда -->
    <div class="flex gap-6 mt-6">
      <div class="flex items-center gap-2">
        <div class="w-3 h-3 bg-copper" />
        <span class="font-sans text-xs text-fog">выбрано</span>
      </div>
      <div class="flex items-center gap-2">
        <div class="w-3 h-3 bg-bone/5 relative">
          <div class="absolute inset-0 flex items-center justify-center text-[8px] text-fog/50">✕</div>
        </div>
        <span class="font-sans text-xs text-fog">занято</span>
      </div>
    </div>

    <!-- Подсказка по состоянию выбора -->
    <p class="font-sans text-xs text-copper-light mt-4 min-h-[1.25rem]">
      <template v-if="!checkIn">Выберите дату заезда</template>
      <template v-else-if="!checkOut">Теперь — дату выезда</template>
      <template v-else>{{ nights }} {{ nightsWord }} · {{ rangeLabel }}</template>
    </p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  houseId: number
  checkIn: Date | null
  checkOut: Date | null
}>()

const emit = defineEmits<{
  (e: 'update:checkIn', v: Date | null): void
  (e: 'update:checkOut', v: Date | null): void
}>()

const { isBooked, isPast, rangeFree } = useAvailability(props.houseId)

const today = new Date()
const viewYear = ref(today.getFullYear())
const viewMonth = ref(today.getMonth())

const weekdays = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс']

const monthTitle = computed(() =>
  new Date(viewYear.value, viewMonth.value, 1).toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
)

const daysInMonth = computed(() => new Date(viewYear.value, viewMonth.value + 1, 0).getDate())

const leadingBlanks = computed(() => {
  const dow = new Date(viewYear.value, viewMonth.value, 1).getDay() // 0=вс
  return (dow + 6) % 7
})

const canGoPrev = computed(
  () => viewYear.value > today.getFullYear() ||
    (viewYear.value === today.getFullYear() && viewMonth.value > today.getMonth())
)

function shiftMonth(delta: number) {
  const d = new Date(viewYear.value, viewMonth.value + delta, 1)
  viewYear.value = d.getFullYear()
  viewMonth.value = d.getMonth()
}

function dateOf(day: number): Date {
  return new Date(viewYear.value, viewMonth.value, day)
}

function sameDay(a: Date | null, b: Date): boolean {
  return !!a && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function inRange(d: Date): boolean {
  return !!props.checkIn && !!props.checkOut && d > props.checkIn && d < props.checkOut
}

function dayDisabled(day: number): boolean {
  const d = dateOf(day)
  if (isPast(d, today)) return true
  // Дата выезда может приходиться на занятый день (выезд утром),
  // поэтому блокируем занятые только при выборе заезда.
  if (!props.checkIn || props.checkOut) return isBooked(d)
  return d <= props.checkIn ? isBooked(d) : !rangeFree(props.checkIn, d)
}

function dayClasses(day: number): string[] {
  const d = dateOf(day)
  const base = ['aspect-square', 'font-sans', 'text-sm', 'transition-colors', 'duration-200', 'relative']
  if (sameDay(props.checkIn, d) || sameDay(props.checkOut, d)) {
    base.push('bg-copper', 'text-ink', 'font-semibold')
  } else if (inRange(d)) {
    base.push('bg-copper/20', 'text-bone')
  } else if (dayDisabled(day)) {
    base.push('text-fog/30', 'bg-bone/[0.02]', 'cursor-not-allowed', 'line-through')
  } else {
    base.push('text-bone/80', 'hover:bg-bone/10')
  }
  return base
}

function pickDay(day: number) {
  const d = dateOf(day)
  if (!props.checkIn || (props.checkIn && props.checkOut)) {
    emit('update:checkIn', d)
    emit('update:checkOut', null)
    return
  }
  if (d <= props.checkIn) {
    emit('update:checkIn', d)
    return
  }
  emit('update:checkOut', d)
}

const nights = computed(() => {
  if (!props.checkIn || !props.checkOut) return 0
  return Math.round((props.checkOut.getTime() - props.checkIn.getTime()) / 86400000)
})

const nightsWord = computed(() => {
  const n = nights.value % 100
  const n1 = n % 10
  if (n > 10 && n < 20) return 'ночей'
  if (n1 === 1) return 'ночь'
  if (n1 >= 2 && n1 <= 4) return 'ночи'
  return 'ночей'
})

const rangeLabel = computed(() => {
  if (!props.checkIn || !props.checkOut) return ''
  const fmt = (d: Date) => d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
  return `${fmt(props.checkIn)} — ${fmt(props.checkOut)}`
})
</script>
