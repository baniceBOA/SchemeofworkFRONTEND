
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType } from 'docx'
import dayjs from 'dayjs'

export async function exportDocx(scheme) {
  const rows = scheme.schedule.map(r => new TableRow({
    children: [
      new TableCell({ children: [new Paragraph(dayjs(r.date).format('YYYY-MM-DD HH:mm'))], width: { size: 25, type: WidthType.PERCENT } }),
      new TableCell({ children: [new Paragraph(r.type)], width: { size: 15, type: WidthType.PERCENT } }),
      new TableCell({ children: [new Paragraph(r.topic || '')], width: { size: 35, type: WidthType.PERCENT } }),
      new TableCell({ children: [new Paragraph(r.note || '')], width: { size: 25, type: WidthType.PERCENT } }),
    ],
  }))

  const doc = new Document({
    sections: [{
      children: [
        new Paragraph({ children: [new TextRun({ text: `Scheme of Work: ${scheme.subject}`, bold: true, size: 28 })] }),
        new Paragraph({ children: [new TextRun({ text: `Term: ${dayjs(scheme.termStart).format('YYYY-MM-DD')} — ${dayjs(scheme.termEnd).format('YYYY-MM-DD')}`, size: 22 })] }),
        new Paragraph({ children: [new TextRun({ text: '' })] }),
        new Table({
          width: { size: 100, type: WidthType.PERCENT },
          rows: [
            new TableRow({
              children: [
                new TableCell({ children: [new Paragraph('Date/Time')] }),
                new TableCell({ children: [new Paragraph('Type')] }),
                new TableCell({ children: [new Paragraph('Topic')] }),
                new TableCell({ children: [new Paragraph('Note')] }),
              ],
            }),
            ...rows,
          ],
        }),
      ],
    }],
  })

  const blob = await Packer.toBlob(doc)
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `scheme-${scheme.subject}.docx`
  a.click()
  URL.revokeObjectURL(url)
}
