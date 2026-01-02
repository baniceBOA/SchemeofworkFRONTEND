
import dayjs from 'dayjs'
import {createLesson, createExam, createActivity, ActivityType} from '../models.js'

export function generateSchedule(scheme, settings) {
  const {
    lessonsPerWeek = 3,
    lessonWeekdays = [1,3,5],
    defaultLessonTime = '10:00',
    exams = [],
    activities = [],
  } = settings

  const allowed = new Set(lessonWeekdays.map(v => v % 7))
  const blockedDates = new Set(
    activities
      .filter(a => a.type === ActivityType.HOLIDAY)
      .map(a => dayjs(a.dateISO).format('YYYY-MM-DD'))
  )

  const topicQueue = []
  scheme.topics.forEach(t => {
    for (let i = 0; i < Number(t.lessonsNeeded || 1); i++) topicQueue.push(t.title)
  })

  const lessons = []
  let lessonsThisWeek = 0

  let cursor = dayjs(scheme.termStart).startOf('day')
  const end = dayjs(scheme.termEnd).startOf('day')

  while (cursor.isBefore(end) || cursor.isSame(end)) {
    const ymd = cursor.format('YYYY-MM-DD')
    const dow = cursor.day()
    if (dow === 1) lessonsThisWeek = 0

    const isAllowedDay = allowed.has(dow)
    const isBlocked = blockedDates.has(ymd)

    if (isAllowedDay && !isBlocked && lessonsThisWeek < lessonsPerWeek && topicQueue.length > 0) {
      const topic = topicQueue.shift()
      const dateISO = cursor.hour(Number(defaultLessonTime.split(':')[0]))
                         .minute(Number(defaultLessonTime.split(':')[1]))
                         .toISOString()
      lessons.push(createLesson({ schemeOfWorkId: scheme.id, topic, date: dateISO, time: defaultLessonTime }))
      lessonsThisWeek++
    }
    cursor = cursor.add(1, 'day')
  }

  const examEntries = exams.map(e => createExam({ schemeOfWorkId: scheme.id, date: e.dateISO, time: e.time }))
  const activityEntries = activities.filter(a => a.type !== ActivityType.HOLIDAY)
    .map(a => createActivity({ schemeOfWorkId: scheme.id, date: a.dateISO, time: a.time, activityType: a.type, note: a.note }))

  const all = [...lessons, ...examEntries, ...activityEntries]
  all.sort((a, b) => dayjs(a.date).valueOf() - dayjs(b.date).valueOf())
  return all
}
