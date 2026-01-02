
import React from 'react'
import {useForm, useFieldArray, Controller} from 'react-hook-form'
import { Box, TextField, Button, Stack, Typography, Paper, Divider, ToggleButton, ToggleButtonGroup } from '@mui/material'
import {LocalizationProvider, DatePicker} from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'
import {ActivityType, createScheme} from '../models.js'

const WEEKDAYS = [
  {label: 'Mon', value: 1},
  {label: 'Tue', value: 2},
  {label: 'Wed', value: 3},
  {label: 'Thu', value: 4},
  {label: 'Fri', value: 5},
  {label: 'Sat', value: 6},
  {label: 'Sun', value: 7},
]

export default function SchemeForm({onSubmit}) {
  const {control, handleSubmit, register} = useForm({
    defaultValues: {
      subject: '',
      termStart: dayjs(),
      termEnd: dayjs().add(3, 'month'),
      lessonsPerWeek: 3,
      defaultLessonTime: '10:00',
      lessonWeekdays: [1,3,5],
      topics: [{ title: '', lessonsNeeded: 1 }],
      exams: [],
      activities: [],
    }
  })

  const { fields: topicFields, append: appendTopic, remove: removeTopic } = useFieldArray({ control, name: 'topics' })
  const { fields: examFields, append: appendExam, remove: removeExam } = useFieldArray({ control, name: 'exams' })
  const { fields: activityFields, append: appendActivity, remove: removeActivity } = useFieldArray({ control, name: 'activities' })

  const submit = (data) => {
    const scheme = createScheme({ subject: data.subject, termStart: data.termStart.toISOString(), termEnd: data.termEnd.toISOString(), topics: data.topics })
    const settings = {
      lessonsPerWeek: Number(data.lessonsPerWeek),
      lessonWeekdays: data.lessonWeekdays,
      defaultLessonTime: data.defaultLessonTime,
      exams: data.exams.map(e => ({ dateISO: dayjs(e.date).hour(Number(e.time.split(':')[0])).minute(Number(e.time.split(':')[1])).toISOString(), time: e.time })),
      activities: data.activities.map(a => ({ dateISO: dayjs(a.date).hour(Number(a.time.split(':')[0])).minute(Number(a.time.split(':')[1])).toISOString(), time: a.time, type: a.type, note: a.note || '' })),
    }
    onSubmit({scheme, settings})
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box component="form" onSubmit={handleSubmit(submit)} sx={{display:'grid', gap: 2}}>
        <Typography variant="h6">Scheme Details</Typography>
        <TextField label="Subject" {...register('subject', {required: true})} />

        <Stack direction="row" spacing={2}>
          <Controller control={control} name="termStart" render={({field}) => <DatePicker label="Term Start" {...field} />} />
          <Controller control={control} name="termEnd" render={({field}) => <DatePicker label="Term End" {...field} />} />
        </Stack>

        <Stack direction="row" spacing={2}>
          <TextField label="Lessons per week" type="number" {...register('lessonsPerWeek', {min:1})} sx={{width:220}} />
          <TextField label="Default lesson time (HH:mm)" {...register('defaultLessonTime')} sx={{width:260}} />
        </Stack>

        <Paper variant="outlined" sx={{p:2}}>
          <Typography variant="subtitle1" sx={{mb:1}}>Lesson Weekdays</Typography>
          <Controller name="lessonWeekdays" control={control} render={({ field }) => (
            <ToggleButtonGroup value={field.value} onChange={(e, newValue) => field.onChange(newValue)} exclusive={false}>
              {WEEKDAYS.map(d => (<ToggleButton key={d.value} value={d.value}>{d.label}</ToggleButton>))}
            </ToggleButtonGroup>
          )} />
        </Paper>

        <Divider />
        <Typography variant="h6">Topics</Typography>
        <Stack spacing={2}>
          {topicFields.map((field, idx) => (
            <Stack key={field.id} direction="row" spacing={2}>
              <TextField label="Topic title" {...register(`topics.${idx}.title`, {required:true})} sx={{flex:1}} />
              <TextField label="Lessons needed" type="number" {...register(`topics.${idx}.lessonsNeeded`, {min:1})} sx={{width:180}} />
              <Button color="error" onClick={() => removeTopic(idx)}>Remove</Button>
            </Stack>
          ))}
          <Button variant="outlined" onClick={() => appendTopic({title:'', lessonsNeeded:1})}>Add Topic</Button>
        </Stack>

        <Divider />
        <Typography variant="h6">Exams</Typography>
        <Stack spacing={2}>
          {examFields.map((field, idx) => (
            <Stack key={field.id} direction="row" spacing={2}>
              <Controller control={control} name={`exams.${idx}.date`} render={({field}) => <DatePicker label="Exam date" {...field} />} />
              <TextField label="Time (HH:mm)" {...register(`exams.${idx}.time`, {required:true})} sx={{width:180}} />
              <Button color="error" onClick={() => removeExam(idx)}>Remove</Button>
            </Stack>
          ))}
          <Button variant="outlined" onClick={() => appendExam({date: dayjs(), time: '09:00'})}>Add Exam</Button>
        </Stack>

        <Divider />
        <Typography variant="h6">Activities</Typography>
        <Stack spacing={2}>
          {activityFields.map((field, idx) => (
            <Stack key={field.id} direction="row" spacing={2}>
              <Controller control={control} name={`activities.${idx}.date`} render={({field}) => <DatePicker label="Activity date" {...field} />} />
              <TextField label="Time (HH:mm)" {...register(`activities.${idx}.time`, {required:true})} sx={{width:180}} />
              <TextField label="Type (holiday/event)" {...register(`activities.${idx}.type`, {required:true})} sx={{width:220}} />
              <TextField label="Note" {...register(`activities.${idx}.note`)} sx={{flex:1}} />
              <Button color="error" onClick={() => removeActivity(idx)}>Remove</Button>
            </Stack>
          ))}
          <Button variant="outlined" onClick={() => appendActivity({date: dayjs(), time: '12:00', type: ActivityType.EVENT})}>Add Activity</Button>
        </Stack>

        <Button type="submit" variant="contained">Generate Scheme</Button>
      </Box>
    </LocalizationProvider>
  )
}
