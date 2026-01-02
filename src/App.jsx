
import React from 'react'
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import {CssBaseline, AppBar, Toolbar, Typography, Container, Button} from '@mui/material'
import Home from './pages/Home.jsx'
import SchemeCreate from './pages/SchemeCreate.jsx'
import SchemeView from './pages/SchemeView.jsx'
import Login from './pages/Login.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import { currentUser, logout } from './services/auth.js'

export default function App() {
  const user = currentUser()
  return (
    <BrowserRouter>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{flexGrow: 1}}>Scheme of Work</Typography>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/create">Create</Button>
          {user?.isAdmin && <Button color="inherit" component={Link} to="/admin">Admin</Button>}
          {user ? (
            <>
              <Typography sx={{ mx: 2 }}>{user.name}</Typography>
              <Button color="inherit" onClick={() => { logout(); window.location.reload(); }}>Logout</Button>
            </>
          ) : (
            <Button color="inherit" component={Link} to="/login">Login</Button>
          )}
        </Toolbar>
      </AppBar>
      <Container sx={{mt: 3}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<SchemeCreate />} />
          <Route path="/view/:id" element={<SchemeView />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Container>
    </BrowserRouter>
  )
}
