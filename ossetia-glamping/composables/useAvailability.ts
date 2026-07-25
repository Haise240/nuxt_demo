/**
 * Демо-календарь занятости.
 * Занятые даты вычисляются детерминированно (хэш от даты + id дома),
 * чтобы SSR и клиент рендерили одинаково и не было hydration mismatch.
 */
export function useAvailability(houseId: number) {
  // Простая детерминированная псевдослучайность от строки
  function hash(str: string): number {
    let h = 0
    for (let i = 0; i < str.length; i++) {
      h = (h * 31 + str.charCodeAt(i)) >>> 0
    }
    return h
  }

  /** Занята ли дата (демо-логика: ~35% дат занято, блоками по 2-3 дня) */
  function isBooked(date: Date): boolean {
    const key = `${houseId}-${date.getFullYear()}-${date.getMonth()}-${Math.floor(date.getDate() / 3)}`
    return hash(key) % 100 < 35
  }

  /** Дата в прошлом (сравнение по дню) */
  function isPast(date: Date, today: Date): boolean {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate())
    const t = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    return d < t
  }

  /** Все дни диапазона свободны */
  function rangeFree(from: Date, to: Date): boolean {
    const d = new Date(from)
    while (d < to) {
      if (isBooked(d)) return false
      d.setDate(d.getDate() + 1)
    }
    return true
  }

  return { isBooked, isPast, rangeFree }
}
