/**
 * Wasabil Webhook Handler — Express.js example
 *
 * Wasabil sends a POST to your notification_url whenever a document
 * changes state (Processing → Issued or Failed).
 *
 * The body contains the full document object.
 *
 * Run:
 *   npm install express
 *   node webhook-handler.js
 */

const express = require('express');
const app = express();
app.use(express.json());

// Document status codes
const STATUS = {
  PENDING: 6,
  PROCESSING: 2,
  ISSUED: 3,
  FAILED: 4,
};

app.post('/webhooks/wasabil', (req, res) => {
  const doc = req.body;

  console.log(`[wasabil] Document ${doc.uuid} → status ${doc.status_id}`);

  if (doc.status_id === STATUS.ISSUED) {
    console.log('✓ Issued');
    console.log('  Folio:', doc.folio);
    console.log('  Total:', doc.current_ntotal);
    console.log('  PDF:', doc.document_pdf_url);
    console.log('  Reference:', doc.invoice_reference); // your internal ID

    // Update your DB, send PDF to customer, etc.
    handleIssued(doc);
  }

  if (doc.status_id === STATUS.FAILED) {
    console.error('✗ Failed:', doc.display_error);

    // Alert your team, retry logic, etc.
    handleFailed(doc);
  }

  // Wasabil expects HTTP 200 to confirm receipt.
  // If it doesn't get 200, it will retry automatically.
  res.sendStatus(200);
});

function handleIssued(doc) {
  // Example: update order status in your DB
  // db.orders.update({ id: doc.invoice_reference }, { folio: doc.folio, pdf: doc.document_pdf_url })

  // Example: send PDF email to customer
  // sendEmail(doc.receiver_email, doc.document_pdf_url)
}

function handleFailed(doc) {
  // Example: alert team on Slack
  // slack.post(`#billing-alerts`, `Invoice ${doc.uuid} failed: ${doc.display_error}`)
}

app.listen(3000, () => console.log('Webhook handler running on :3000'));
