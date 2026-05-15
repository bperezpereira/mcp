/**
 * Wasabil API — Emit a Chilean sales invoice (Factura de Venta, tipo 33)
 *
 * Requirements:
 *   - WASABIL_TOKEN env variable (get it at app.wasabil.com/api-tokens)
 *
 * Run:
 *   WASABIL_TOKEN=wsb_live_... node emit-invoice.js
 */

const WASABIL_API = 'https://api.wasabil.com/api';

async function emitInvoice() {
  const response = await fetch(`${WASABIL_API}/documents`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.WASABIL_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sii_document_type_code: 33,         // Factura de Venta
      issue: true,                         // emit immediately
      payment_method: 'contado',
      receiver_rut: '76.086.428-5',
      receiver_name: 'Cliente SpA',
      receiver_email: 'facturacion@cliente.cl',
      invoice_reference: 'OC-2026-001',   // your internal ID
      notification_url: 'https://your-system.com/webhooks/wasabil',
      details: [
        {
          name: 'Software license — May 2026',
          price: 150000,
          quantity: 1,
        },
        {
          name: 'Additional users (3)',
          price: 25000,
          quantity: 3,
        },
      ],
    }),
  });

  const { data, success } = await response.json();

  if (!success) {
    console.error('Error:', data);
    process.exit(1);
  }

  console.log('Document created:', data.uuid);
  console.log('Status:', data.status_id); // 2=Processing, 3=Issued, 4=Failed

  // The document is now async — status will update via webhook.
  // Poll for status if you need it synchronously:
  if (data.status_id === 2) {
    console.log('Document is processing. Listen for webhook at notification_url.');
  }

  if (data.status_id === 3) {
    console.log('Folio:', data.folio);
    console.log('PDF:', data.document_pdf_url);
    console.log('XML:', data.document_xml_url);
  }
}

emitInvoice().catch(console.error);
