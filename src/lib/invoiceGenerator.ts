import jsPDF from 'jspdf';
import type { Invoice, Payment, Trip, User } from '@/types';

interface InvoiceData {
  parent: User;
  driver: User;
  month: string;
  trips: Trip[];
  payments: Payment[];
  totalAmount: number;
}

export const generateMonthlyInvoice = (data: InvoiceData): jsPDF => {
  const doc = new jsPDF();

  // Header
  doc.setFillColor(0, 86, 179); // Trust Blue
  doc.rect(0, 0, 210, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.text('SAFE TAXI', 20, 20);

  doc.setFontSize(10);
  doc.text('Scholar Transport Invoice', 20, 30);

  // Reset color
  doc.setTextColor(0, 0, 0);

  // Invoice Details
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', 20, 55);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Invoice #: INV-${data.month}-${data.parent.id.slice(0, 8)}`, 20, 65);
  doc.text(`Date: ${new Date().toLocaleDateString('en-ZA')}`, 20, 72);
  doc.text(`Period: ${data.month}`, 20, 79);

  // Parent Details
  doc.setFont('helvetica', 'bold');
  doc.text('BILLED TO:', 20, 95);
  doc.setFont('helvetica', 'normal');
  doc.text(data.parent.name, 20, 102);
  doc.text(`Phone: ${data.parent.phoneNumber}`, 20, 109);

  // Driver Details
  doc.setFont('helvetica', 'bold');
  doc.text('DRIVER:', 120, 95);
  doc.setFont('helvetica', 'normal');
  doc.text(data.driver.name, 120, 102);
  doc.text(`Phone: ${data.driver.phoneNumber}`, 120, 109);

  // Trip Details Table
  let yPos = 130;

  doc.setFont('helvetica', 'bold');
  doc.text('Date', 20, yPos);
  doc.text('Type', 60, yPos);
  doc.text('Route', 90, yPos);
  doc.text('Amount', 160, yPos, { align: 'right' });

  doc.setLineWidth(0.5);
  doc.line(20, yPos + 2, 190, yPos + 2);

  yPos += 10;
  doc.setFont('helvetica', 'normal');

  data.trips.forEach((trip) => {
    doc.text(
      new Date(trip.startTime).toLocaleDateString('en-ZA'),
      20,
      yPos
    );
    doc.text(trip.type === 'morning' ? 'Morning' : 'Afternoon', 60, yPos);
    doc.text('School Run', 90, yPos);
    doc.text('R150.00', 160, yPos, { align: 'right' });

    yPos += 7;

    // Page break if needed
    if (yPos > 270) {
      doc.addPage();
      yPos = 20;
    }
  });

  // Summary
  yPos += 10;
  doc.setLineWidth(0.5);
  doc.line(20, yPos, 190, yPos);

  yPos += 10;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('SUBTOTAL:', 120, yPos);
  doc.text(`R${data.totalAmount.toFixed(2)}`, 160, yPos, { align: 'right' });

  yPos += 8;
  doc.setFontSize(14);
  doc.text('TOTAL DUE:', 120, yPos);
  doc.text(`R${data.totalAmount.toFixed(2)}`, 160, yPos, { align: 'right' });

  // Payment Information
  yPos += 20;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('PAYMENT OPTIONS:', 20, yPos);

  yPos += 7;
  doc.setFont('helvetica', 'normal');
  doc.text('1. In-App Payment (Card/EFT)', 20, yPos);
  yPos += 6;
  doc.text('2. Kasi-Pay at Shoprite/Pick n Pay', 20, yPos);
  yPos += 6;
  doc.text('3. Direct EFT - Details in app', 20, yPos);

  // Footer
  doc.setFillColor(240, 240, 240);
  doc.rect(0, 270, 210, 27, 'F');

  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text(
    'Safe Taxi App - Building safer communities, one trip at a time',
    105,
    280,
    { align: 'center' }
  );
  doc.text(
    'For support, WhatsApp: +27 XX XXX XXXX',
    105,
    286,
    { align: 'center' }
  );

  return doc;
};

export const sendInvoiceViaWhatsApp = async (
  phoneNumber: string,
  invoice: jsPDF
): Promise<boolean> => {
  try {
    // Convert PDF to blob
    const pdfBlob = invoice.output('blob');

    // Upload to storage
    const formData = new FormData();
    formData.append('file', pdfBlob, 'invoice.pdf');

    const uploadResponse = await fetch('/api/upload/invoice', {
      method: 'POST',
      body: formData,
    });

    if (!uploadResponse.ok) throw new Error('Upload failed');

    const { url } = await uploadResponse.json();

    // Send via WhatsApp (using Twilio or Africa's Talking)
    const whatsappResponse = await fetch('/api/whatsapp/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: phoneNumber,
        message: `📄 Your Safe Taxi monthly invoice is ready!\n\nView and pay here: ${url}`,
        media: url,
      }),
    });

    if (!whatsappResponse.ok) throw new Error('WhatsApp send failed');

    return true;
  } catch (err) {
    console.error('Failed to send invoice:', err);
    return false;
  }
};

export const autoGenerateMonthlyInvoices = async () => {
  try {
    const response = await fetch('/api/invoices/generate-all', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        month: new Date().toISOString().slice(0, 7), // YYYY-MM
      }),
    });

    if (!response.ok) throw new Error('Batch invoice generation failed');

    const { generated, sent } = await response.json();
    console.log(`Generated ${generated} invoices, sent ${sent} via WhatsApp`);

    return { generated, sent };
  } catch (err) {
    console.error('Auto-invoice generation failed:', err);
    throw err;
  }
};

