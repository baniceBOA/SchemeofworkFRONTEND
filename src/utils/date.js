
import dayjs from 'dayjs'

export const toISO = (d) => dayjs(d).toISOString()
export const fmt = (iso) => dayjs(iso).format('YYYY-MM-DD')
export const fmtTime = (iso) => dayjs(iso).format('HH:mm')

export function eachDay(startISO, endISO) {
  const start = dayjs(startISO).startOf('day')
  const end = dayjs(endISO).startOf('day')
  const days = []
  let cursor = start
  while (cursor.isBefore(end) || cursor.isSame(end)) {
    days.push(cursor)
    cursor = cursor.add(1, 'day')
  }
  return days
}
