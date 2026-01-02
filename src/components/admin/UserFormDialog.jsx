
import React, { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, FormControlLabel, Checkbox, Stack, FormControl, InputLabel, Select, MenuItem } from '@mui/material'

const ROLE_OPTIONS = ['admin','teacher','viewer']

export default function UserFormDialog({ open, onClose, onSubmit }) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('teacher')

  const submit = () => {
    onSubmit({ email, name, password, role })
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>New User</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField label="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <TextField label="Name" value={name} onChange={e => setName(e.target.value)} />
          <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <FormControl>
            <InputLabel id="role-label">Role</InputLabel>
            <Select labelId="role-label" value={role} label="Role" onChange={e => setRole(e.target.value)}>
              {ROLE_OPTIONS.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={submit}>Create</Button>
      </DialogActions>
    </Dialog>
  )
}
