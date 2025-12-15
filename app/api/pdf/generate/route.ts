import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jsPDF } from 'jspdf'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const { type, data } = await request.json()

    if (!type || !data) {
      return NextResponse.json(
        { error: 'Type and data are required' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Create PDF
    const doc = new jsPDF()

    // Add content based on type
    switch (type) {
      case 'quote':
        generateQuotePDF(doc, data)
        break
      case 'invoice':
        generateInvoicePDF(doc, data)
        break
      case 'contract':
        generateContractPDF(doc, data)
        break
      default:
        return NextResponse.json({ error: 'Invalid PDF type' }, { status: 400 })
    }

    // Convert to base64
    const pdfBase64 = doc.output('datauristring')

    return NextResponse.json({
      pdf: pdfBase64,
      filename: `${type}-${Date.now()}.pdf`,
    })
  } catch (error) {
    console.error('Error generating PDF:', error)
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    )
  }
}

function generateQuotePDF(doc: jsPDF, data: any) {
  doc.setFontSize(20)
  doc.text('QUOTATION', 20, 20)

  doc.setFontSize(12)
  doc.text(`Quote Number: ${data.quoteNumber || 'N/A'}`, 20, 40)
  doc.text(`Date: ${new Date().toLocaleDateString('en-GB')}`, 20, 50)
  doc.text(`Client: ${data.clientName || 'N/A'}`, 20, 60)

  doc.text('Description:', 20, 80)
  doc.setFontSize(10)
  const lines = doc.splitTextToSize(data.description || '', 170)
  doc.text(lines, 20, 90)

  doc.setFontSize(12)
  doc.text(`Total: £${data.total || '0.00'}`, 20, 120)
}

function generateInvoicePDF(doc: jsPDF, data: any) {
  doc.setFontSize(20)
  doc.text('INVOICE', 20, 20)

  doc.setFontSize(12)
  doc.text(`Invoice Number: ${data.invoiceNumber || 'N/A'}`, 20, 40)
  doc.text(`Date: ${new Date().toLocaleDateString('en-GB')}`, 20, 50)
  doc.text(`Due Date: ${data.dueDate || 'N/A'}`, 20, 60)
  doc.text(`Client: ${data.clientName || 'N/A'}`, 20, 70)

  doc.text('Items:', 20, 90)
  doc.setFontSize(10)
  const items = data.items || []
  items.forEach((item: any, i: number) => {
    doc.text(`${item.description}: £${item.amount}`, 20, 100 + (i * 10))
  })

  doc.setFontSize(14)
  doc.text(`Total: £${data.total || '0.00'}`, 20, 140)
}

function generateContractPDF(doc: jsPDF, data: any) {
  doc.setFontSize(18)
  doc.text('SERVICE CONTRACT', 20, 20)

  doc.setFontSize(12)
  doc.text(`Contract Number: ${data.contractNumber || 'N/A'}`, 20, 40)
  doc.text(`Date: ${new Date().toLocaleDateString('en-GB')}`, 20, 50)
  doc.text(`Parties: ${data.parties || 'N/A'}`, 20, 60)

  doc.setFontSize(10)
  const terms = doc.splitTextToSize(data.terms || '', 170)
  doc.text(terms, 20, 80)
}
