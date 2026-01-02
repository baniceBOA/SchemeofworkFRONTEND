
import React, { useState } from 'react'
import { Box, TextField, Button, Stack, Typography, Alert } from '@mui/material'
import { login, register } from '../services/auth.js'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      if (mode === 'login') await login({ email, password })
      else await register({ email, password, name })
      navigate('/')
    } catch (e) {
      setErr(e?.response?.data?.error || 'Failed')
    }
  }

  return (
    <Box component="form" onSubmit={submit} sx={{ maxWidth: 420, mx: 'auto', mt: 4, display: 'grid', gap: 2 }}>
      <Typography variant="h5">{mode === 'login' ? 'Sign in' : 'Create account'}</Typography>
      {err && <Alert severity="error">{err}</Alert>}
      {mode !== 'login' && (
        <TextField label="Name" value={name} onChange={e => setName(e.target.value)} />
      )}
      <TextField label="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <Stack direction="row" spacing={2}>
        <Button type="submit" variant="contained">{mode === 'login' ? 'Login' : 'Register'}</Button>
        <Button variant="text" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Create account' : 'Have an account? Sign in'}
        </Button>
      </Stack>
    </Box>
  )
}
