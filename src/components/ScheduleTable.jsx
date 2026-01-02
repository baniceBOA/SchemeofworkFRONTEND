
import React from 'react'
import dayjs from 'dayjs'
import { DataGrid } from '@mui/x-data-grid'
import {ActivityType} from '../models.js'

export default function ScheduleTable({rows, onUpdateRow}) {
  const columns = [
    { field: 'type', headerName: 'Type', width: 130 },
    { field: 'topic', headerName: 'Topic', width: 220, editable: true,
      valueGetter: (params) => params.row.type === ActivityType.LESSON ? params.row.topic : '' },
    { field: 'date', headerName: 'Date', width: 180,
      valueFormatter: (params) => dayjs(params.value).format('YYYY-MM-DD HH:mm') },
    { field: 'time', headerName: 'Time', width: 120, editable: true },
    { field: 'note', headerName: 'Note', width: 220, editable: true },
  ]

  const processRowUpdate = (newRow) => {
    onUpdateRow(newRow)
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
