/**
 * Wasabil API — Emit a Chilean boleta (Boleta de Venta, tipo 39)
 *
 * Boletas don't require receiver RUT or name (anonymous consumer sales).
 * Use this for B2C checkouts, SaaS subscriptions, etc.
 *
 * Run:
 *   WASABIL_TOKEN=wsb_live_... node emit-receipt.js
 */

const WASABIL_API = 'https://api.wasabil.com/api';

async function emitReceipt({ amount, description, customerEmail, orderId }) {
  const response = await fetch(`${WASABIL_API}/documents`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.WASABIL_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sii_document_type_code: 39,   // Boleta de Venta
      issue: true,
      payment_method: 'contado',
      receiver_email: customerEmail,
      invoice_reference: orderId,
      details: [
        { name: description, price: amount, quantity: 1 },
      ],
    }),
  });

  const { data, success } = await response.json();
  if (!success) throw new Error(JSON.stringify(data));
  return data;
}

// Example: emit after a Stripe payment confirmation
async function handleStripePayment(stripeEvent) {
  const { amount, customer_email, id } = stripeEvent.data.object;

  const doc = await emitReceipt({
    amount: Math.round(amount / 10), // Stripe uses cents × 10 for CLP
    description: 'Monthly subscription',
    customerEmail: customer_email,
    orderId: id,
  });

  console.log('Boleta created:', doc.uuid);
  return doc;
}

// Quick test
emitReceipt({
  amount: 9990,
  description: 'Pro plan — May 2026',
  customerEmail: 'customer@example.com',
  orderId: 'order_test_001',
}).then(doc => {
  console.log('uuid:', doc.uuid);
  console.log('status:', doc.status_id);
}).catch(console.error);
