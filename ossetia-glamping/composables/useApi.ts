export interface BookingPayload {
  name: string
  phone: string
  houseName?: string
  checkIn?: string
  checkOut?: string
  guests?: number | string
  message?: string
}

export interface ApiResponse {
  success: boolean
  message: string
}

export function useApi() {
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const submitBooking = async (payload: BookingPayload): Promise<ApiResponse> => {
    isLoading.value = true
    error.value = null
    try {
      await $fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: payload,
        headers: { Accept: 'application/json' },
      })
      return { success: true, message: 'Заявка отправлена. Подтвердим бронь в течение часа.' }
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Произошла ошибка. Попробуйте позже.'
      error.value = message
      return { success: false, message }
    } finally {
      isLoading.value = false
    }
  }

  return { isLoading, error, submitBooking }
}
