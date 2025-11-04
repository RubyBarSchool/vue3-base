import { test, expect } from '@playwright/test'

test.describe('Search Flow', () => {
  test('should search and display results', async ({ page }) => {
    await page.goto('/')
    
    // Wait for page to load
    await page.waitForSelector('input[type="text"]')
    
    // Type search query
    await page.fill('input[type="text"]', 'laptop')
    await page.waitForTimeout(500) // Wait for debounce
    
    // Navigate to search page
    await page.goto('/s?q=laptop')
    
    // Check if search results are displayed
    await expect(page.locator('text=Tìm thấy')).toBeVisible()
  })
})

