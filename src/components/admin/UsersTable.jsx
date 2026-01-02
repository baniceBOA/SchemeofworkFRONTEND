
import React from 'react'
import { DataGrid } from '@mui/x-data-grid'
import { IconButton, Stack } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'

const ROLE_OPTIONS = ['admin','teacher','viewer']

export default function UsersTable({ rows, onUpdate, onDelete }) {
  const columns = [
    { field: 'email', headerName: 'Email', flex: 1 },
    { field: 'name', headerName: 'Name', flex: 1, editable: true },
    { field: 'role', headerName: 'Role', width: 160, editable: true, type: 'singleSelect', valueOptions: ROLE_OPTIONS },
    { field: 'last_login_at', headerName: 'Last Login', width: 200 },
    { field: 'created_at', headerName: 'Created', width: 200 },
    {
      field: 'actions', headerName: 'Actions', width: 120, sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton color="error" onClick={() => onDelete(params.row.id)}><DeleteIcon /></IconButton>
        </Stack>
      )
    }
  ]

  const processRowUpdate = async (newRow) => {
    const payload = { email: newRow.email, name: newRow.name, role: newRow.role }
    await onUpdate(newRow.id, payload)
    return newRow
  }

  return (
    <div style={{ height: 520, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        getRowId={(r) => r.id}
        pageSizeOptions={[10, 25, 50]}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        processRowUpdate={processRowUpdate}
        disableRowSelectionOnClick
      />
    </div>
  )
}
