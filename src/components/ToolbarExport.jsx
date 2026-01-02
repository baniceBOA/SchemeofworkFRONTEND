
import React from 'react'
import {Stack, Button} from '@mui/material'
import {exportPdf} from '../export/exportPdf.js'
import {exportDocx} from '../export/exportDocx.js'

export default function ToolbarExport({scheme}) {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="outlined" onClick={() => exportPdf(scheme)}>Export PDF</Button>
      <Button variant="outlined" onClick={() => exportDocx(scheme)}>Export DOCX</Button>
    </Stack>
  )
}
