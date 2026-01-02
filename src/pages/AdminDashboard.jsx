
import React, { useEffect, useState } from 'react'
import { Stack, Paper, Typography, Button, Snackbar, Alert } from '@mui/material'
import { currentUser } from '../services/auth.js'
import { adminListUsers, adminCreateUser, adminUpdateUser, adminDeleteUser, adminStats, adminLogs } from '../services/admin.js'
import UsersTable from '../components/admin/UsersTable.jsx'
import UserFormDialog from '../components/admin/UserFormDialog.jsx'
import StatsCard from '../components/admin/StatsCard.jsx'
import LogsTable from '../components/admin/LogsTable.jsx'

export default function AdminDashboard() {
  const user = currentUser()
  const [users, setUsers] = useState([])
  const [stats, setStats] = useState(null)
  const [logs, setLogs] = useState([])
  const [openCreate, setOpenCreate] = useState(false)
  const [toast, setToast] = useState({ open: false, msg: '', severity: 'success' })

  const loadAll = async () => {
    const list = await adminListUsers(); setUsers(list)
    setStats(await adminStats(30))
    setLogs(await adminLogs(200))
  }

  useEffect(() => { if (user?.role === 'admin') loadAll() }, [user])

  if (!user || user.role !== 'admin') {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">Admin only</Typography>
        <Typography color="text.secondary">You need admin privileges to access the dashboard.</Typography>
      </Paper>
    )
  }

  const handleCreate = async (payload) => {
    try {
      const created = await adminCreateUser(payload)
      setUsers(prev => [ created, ...prev ])
      setOpenCreate(false)
      setToast({ open: true, msg: 'User created', severity: 'success' })
      setLogs(await adminLogs(200))
    } catch (e) {
      setToast({ open: true, msg: e?.response?.data?.error || 'Failed to create user', severity: 'error' })
    }
  }

  const handleUpdate = async (id, payload) => {
    try {
      const updated = await adminUpdateUser(id, payload)
      setUsers(prev => prev.map(u => u.id === id ? updated : u))
      setToast({ open: true, msg: 'User updated', severity: 'success' })
      setLogs(await adminLogs(200))
    } catch (e) {
      setToast({ open: true, msg: e?.response?.data?.error || 'Failed to update user', severity: 'error' })
    }
  }

  const handleDelete = async (id) => {
    try {
      await adminDeleteUser(id)
      setUsers(prev => prev.filter(u => u.id !== id))
      setToast({ open: true, msg: 'User deleted', severity: 'success' })
      setLogs(await adminLogs(200))
    } catch (e) {
      setToast({ open: true, msg: e?.response?.data?.error || 'Failed to delete user', severity: 'error' })
    }
  }

  const refreshStats = async (days) => { setStats(await adminStats(days)) }

  const refreshLogs = async () => { setLogs(await adminLogs(200)) }

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={2} alignItems="center">
        <Typography variant="h5">Admin Dashboard</Typography>
        <Button variant="contained" onClick={() => setOpenCreate(true)}>New User</Button>
        <Button variant="outlined" onClick={loadAll}>Refresh All</Button>
      </Stack>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>Users</Typography>
        <UsersTable rows={users} onUpdate={handleUpdate} onDelete={handleDelete} />
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>Stats</Typography>
        <StatsCard stats={stats} onRefresh={refreshStats} />
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Audit Logs</Typography>
          <Button variant="text" onClick={refreshLogs}>Refresh</Button>
        </Stack>
        <LogsTable rows={logs} />
      </Paper>

      <UserFormDialog open={openCreate} onClose={() => setOpenCreate(false)} onSubmit={handleCreate} />

      <Snackbar open={toast.open} autoHideDuration={3000} onClose={() => setToast({ ...toast, open: false })}>
        <Alert severity={toast.severity} sx={{ width: '100%' }}>{toast.msg}</Alert>
      </Snackbar>
    </Stack>
  )
}
