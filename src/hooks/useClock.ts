import { useEffect, useState } from 'react'

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/London',
  weekday: 'short', day: '2-digit', month: 'short',
  hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
})

export type ClockValue = {
  date: string
  lockScreenDate: string
  time: string
}

export function formatClock(now: Date): ClockValue {
  const parts = formatter.formatToParts(now)
  const { weekday, day, month, hour, minute, second } = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  )
  return {
    date: `${weekday} ${day} ${month}`,
    lockScreenDate: `${weekday} ${month} ${Number(day)}`,
    time: `${hour}:${minute}:${second}`,
  }
}

export function useClock(): ClockValue {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  return formatClock(now)
}
