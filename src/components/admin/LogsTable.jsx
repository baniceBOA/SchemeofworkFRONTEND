
import React from 'react'
import { DataGrid } from '@mui/x-data-grid'

export default function LogsTable({ rows }) {
  const columns = [
    { field: 'createdAt', headerName: 'Time', width: 200 },
    { field: 'action', headerName: 'Action', width: 160 },
    { field: 'actorEmail', headerName: 'Actor', flex: 1 },
    { field: 'targetEmail', headerName: 'Target', flex: 1 },
    { field: 'details', headerName: 'Details', flex: 2, valueFormatter: (p) => p.value ? JSON.stringify(p.value) : '' },
  ]

  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid rows={rows} columns={columns} getRowId={(r) => r.id} pageSizeOptions={[10, 25, 50]} initialState={{ pagination: { paginationModel: { pageSize: 10 }}}} />
    </div>
  )
}
