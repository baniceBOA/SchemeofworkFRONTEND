
import React, { useEffect, useState } from 'react'
import { listSchemes } from '../services/storage.js'
import { Link as RouterLink } from 'react-router-dom'
import {Stack, Paper, Typography, Button} from '@mui/material'

export default function Home() {
  const [schemes, setSchemes] = useState([])
  useEffect(() => { (async () => setSchemes(await listSchemes()))() }, [])

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Saved Schemes</Typography>
      {schemes.length === 0 && <Typography color="text.secondary">No schemes yet.</Typography>}
      {schemes.map(s => (
        <Paper key={s.id} sx={{p:2, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <Typography>{s.subject}: {new Date(s.termStart).toLocaleDateString()}–{new Date(s.termEnd).toLocaleDateString()}</Typography>
          <Button component={RouterLink} to={`/view/${s.id}`} variant="outlined">Open</Button>
        </Paper>
      ))}
      <Button component={RouterLink} to="/create" variant="contained">Create New Scheme</Button>
    </Stack>
  )
}
