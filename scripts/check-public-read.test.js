import { expect, it, vi } from 'vitest'
import { checkPublicRead } from './check-public-read.mjs'

function client(abortSignal) {
  return { from: () => ({ select: () => ({ abortSignal }) }) }
}

it('reports a status for a blank HEAD error', async () => {
  const result = await checkPublicRead(client(() => ({ error: { message: '' }, status: 526 })), 'projects')
  expect(result.ok).toBe(false)
  expect(result.message).toMatch(/projects: HTTP 526 \(\d+ ms\)/)
})

it('keeps transport exceptions out of the diagnostic', async () => {
  const result = await checkPublicRead(client(() => { throw new Error('sensitive URL') }), 'projects')
  expect(result.message).toContain('network or client error')
  expect(result.message).not.toContain('sensitive')
})

it('distinguishes a deadline from a network failure', async () => {
  const timeout = vi.spyOn(AbortSignal, 'timeout').mockReturnValue(AbortSignal.abort())
  try {
    const result = await checkPublicRead(client(() => ({ error: {}, status: 0 })), 'projects')
    expect(result.message).toContain('timed out')
  } finally {
    timeout.mockRestore()
  }
})
