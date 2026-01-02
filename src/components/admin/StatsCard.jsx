
import React, { useState } from 'react'
import { Stack, TextField, Button, Chip, Typography } from '@mui/material'

export default function StatsCard({ stats, onRefresh }) {
  const [days, setDays] = useState(30)
  const counts = stats?.countsByRole || {}
  const active = stats?.activeByRole || {}

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={2} alignItems="center">
        <TextField label="Window (days)" type="number" value={days} onChange={e => setDays(Number(e.target.value))} sx={{ width: 200 }} />
        <Button variant="outlined" onClick={() => onRefresh(days)}>Refresh</Button>
      </Stack>
      {stats ? (
        <Stack direction="row" spacing={2} flexWrap="wrap">
          <Chip label={`Total users: ${stats.totalUsers}`} />
          <Chip color="primary" label={`Active (${stats.windowDays}d): ${stats.activeUsers}`} />
          {Object.entries(counts).map(([role, c]) => (
            <Chip key={role} label={`${role}: ${c}`} />
          ))}
          {Object.entries(active).map(([role, c]) => (
            <Chip key={`active-${role}`} color="success" label={`Active ${role}: ${c}`} />
          ))}
        </Stack>
      ) : (
        <Typography color="text.secondary">No stats yet.</Typography>
      )}
    </Stack>
  )
}
