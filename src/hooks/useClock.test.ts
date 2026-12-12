import { expect, it } from 'vitest'
import { formatClock } from './useClock'

it.each([
  ['2026-12-12T20:35:42Z', 'Sat 12 Dec', '20:35:42'],
  ['2026-06-30T23:00:00Z', 'Wed 01 Jul', '00:00:00'],
  ['2026-03-29T00:59:59Z', 'Sun 29 Mar', '00:59:59'],
  ['2026-03-29T01:00:00Z', 'Sun 29 Mar', '02:00:00'],
  ['2026-10-25T00:59:59Z', 'Sun 25 Oct', '01:59:59'],
  ['2026-10-25T01:00:00Z', 'Sun 25 Oct', '01:00:00'],
])('shows the London date and time at %s', (timestamp, date, time) => {
  expect(formatClock(new Date(timestamp))).toMatchObject({ date, time })
})

it('shows the same London calendar day on both screens after midnight in summer', () => {
  expect(formatClock(new Date('2026-06-30T23:05:03Z'))).toEqual({
    date: 'Wed 01 Jul', lockScreenDate: 'Wed Jul 1', time: '00:05:03',
  })
})
