
import { v4 as uuid } from 'uuid'

export const ActivityType = {
  LESSON: 'lesson',
  EXAM: 'exam',
  HOLIDAY: 'holiday',
  EVENT: 'event',
}

export function createScheme({subject, termStart, termEnd, topics}) {
  return {
    id: uuid(),
    subject,
    termStart,
    termEnd,
    topics: topics.map(t => ({ id: uuid(), title: t.title, lessonsNeeded: Number(t.lessonsNeeded || 1) })),
  }
}

export function createLesson({schemeOfWorkId, topic, date, time}) {
  return { id: uuid(), schemeOfWorkId, type: ActivityType.LESSON, topic, date, time }
}

export function createExam({schemeOfWorkId, date, time}) {
  return { id: uuid(), schemeOfWorkId, type: ActivityType.EXAM, date, time }
}

export function createActivity({schemeOfWorkId, date, time, activityType, note}) {
  return { id: uuid(), schemeOfWorkId, type: activityType, date, time, note }
}
