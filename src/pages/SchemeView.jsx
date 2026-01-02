
import React, { useEffect, useState } from 'react'
import {useParams} from 'react-router-dom'
import {getScheme, saveScheme} from '../services/storage.js'
import {Typography, Stack, Paper} from '@mui/material'
import ScheduleTable from '../components/ScheduleTable.jsx'
import ToolbarExport from '../components/ToolbarExport.jsx'

export default function SchemeView() {
  const {id} = useParams()
  const [scheme, setScheme] = useState(null)

  useEffect(() => { (async () => setScheme(await getScheme(id)))() }, [id])

  if (!scheme) return <Typography>Loading...</Typography>

  const handleUpdateRow = async (updatedRow) => {
    const schedule = scheme.schedule.map(r => r.id === updatedRow.id ? updatedRow : r)
    const updated = {...scheme, schedule}
    await saveScheme(updated)
    setScheme(updated)
  }

  return (
    <Stack spacing={2}>
      <Paper sx={{p:2}}>
        <Typography variant="h6">{scheme.subject}</Typography>
        <Typography color="text.secondary">
          Term: {new Date(scheme.termStart).toLocaleDateString()} — {new Date(scheme.termEnd).toLocaleDateString()}
        </Typography>
      </Paper>

      <ToolbarExport scheme={scheme} />

      <ScheduleTable rows={scheme.schedule} onUpdateRow={handleUpdateRow} />
    </Stack>
  )
}
