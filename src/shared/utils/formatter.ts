import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/vi'

dayjs.extend(relativeTime)
dayjs.locale('vi')

export const formatter = {
  /**
   * Format currency (VND)
   */
  currency: (amount: number | string): string => {
    const num = typeof amount === 'string' ? parseFloat(amount) : amount
    if (isNaN(num)) return '0 ₫'
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num)
  },

  /**
   * Format number with thousand separators
   */
  number: (num: number | string): string => {
    const n = typeof num === 'string' ? parseFloat(num) : num
    if (isNaN(n)) return '0'
    return new Intl.NumberFormat('vi-VN').format(n)
  },

  /**
   * Format date
   */
  date: (date: string | Date, format = 'DD/MM/YYYY'): string => {
    return dayjs(date).format(format)
  },

  /**
   * Format relative time (e.g., "2 giờ trước")
   */
  relativeTime: (date: string | Date): string => {
    return dayjs(date).fromNow()
  },

  /**
   * Format phone number
   */
  phone: (phone: string): string => {
    if (!phone) return ''
    const cleaned = phone.replace(/\D/g, '')
    if (cleaned.length === 10) {
      return cleaned.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3')
    }
    return phone
  },

  /**
   * Truncate text
   */
  truncate: (text: string, length: number): string => {
    if (text.length <= length) return text
    return text.slice(0, length) + '...'
  },
}

