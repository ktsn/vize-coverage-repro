import { expect, test } from 'vitest'
import Page from './src/pages/Old.vue'

test('import without mounting', () => {
  expect(Page).toBeDefined()
})
