
import { jsPDF } from 'jspdf'
import dayjs from 'dayjs'

export function exportPdf(scheme) {
  const doc = new jsPDF()
  let y = 10
  doc.setFontSize(14)
  doc.text(`Scheme of Work: ${scheme.subject}`, 10, y); y += 8
  doc.setFontSize(11)
  doc.text(`Term: ${dayjs(scheme.termStart).format('YYYY-MM-DD')} — ${dayjs(scheme.termEnd).format('YYYY-MM-DD')}`, 10, y); y += 10
  doc.setFontSize(11)
  doc.text('Schedule:', 10, y); y += 8
  doc.setFontSize(10)
  scheme.schedule.forEach((row) => {
    const line = `${dayjs(row.date).format('YYYY-MM-DD HH:mm')}  |  ${row.type.toUpperCase()}  |  ${row.topic || ''}  ${row.note ? ' | '+row.note : ''}`
    doc.text(line, 10, y)
    y += 6
    if (y > 280) { doc.addPage(); y = 10 }
  })
  doc.save(`scheme-${scheme.subject}.pdf`)
}
