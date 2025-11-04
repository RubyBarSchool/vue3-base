import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ref } from 'vue'
import { useDebounce } from '@/shared/hooks/useDebounce'

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('debounces value changes', async () => {
    const value = ref('test')
    const debounced = useDebounce(value, 300)

    value.value = 'test1'
    expect(debounced.value).toBe('test')

    vi.advanceTimersByTime(300)
    expect(debounced.value).toBe('test1')
  })
})

