"""
Wasabil API — Emit a Chilean sales invoice (Factura de Venta, tipo 33)

Requirements:
    pip install requests

Usage:
    WASABIL_TOKEN=wsb_live_... python emit_invoice.py
"""

import os
import requests

WASABIL_API = "https://api.wasabil.com/api"


def emit_invoice(
    receiver_rut: str,
    receiver_name: str,
    items: list[dict],
    receiver_email: str = None,
    reference: str = None,
    webhook_url: str = None,
) -> dict:
    """
    Emit a Factura de Venta (tipo 33) and return the document object.

    Args:
        receiver_rut:   RUT of the recipient, e.g. "76.086.428-5"
        receiver_name:  Legal name, e.g. "Cliente SpA"
        items:          List of {"name": str, "price": int, "quantity": int}
        receiver_email: Optional email to send the PDF to
        reference:      Your internal ID (order number, CRM ID, etc.)
        webhook_url:    URL to receive status updates
    """
    payload = {
        "sii_document_type_code": 33,
        "issue": True,
        "payment_method": "contado",
        "receiver_rut": receiver_rut,
        "receiver_name": receiver_name,
        "details": items,
    }
    if receiver_email:
        payload["receiver_email"] = receiver_email
    if reference:
        payload["invoice_reference"] = reference
    if webhook_url:
        payload["notification_url"] = webhook_url

    resp = requests.post(
        f"{WASABIL_API}/documents",
        headers={
            "Authorization": f"Bearer {os.environ['WASABIL_TOKEN']}",
            "Content-Type": "application/json",
        },
        json=payload,
        timeout=30,
    )
    resp.raise_for_status()
    result = resp.json()

    if not result["success"]:
        raise ValueError(f"API error: {result}")

    return result["data"]


if __name__ == "__main__":
    doc = emit_invoice(
        receiver_rut="76.086.428-5",
        receiver_name="Cliente SpA",
        receiver_email="facturacion@cliente.cl",
        reference="OC-2026-001",
        items=[
            {"name": "Software license — May 2026", "price": 150000, "quantity": 1},
            {"name": "Additional users", "price": 25000, "quantity": 3},
        ],
    )

    print(f"UUID:   {doc['uuid']}")
    print(f"Status: {doc['status_id']}")  # 2=Processing, 3=Issued, 4=Failed

    if doc["status_id"] == 3:
        print(f"Folio:  {doc['folio']}")
        print(f"PDF:    {doc['document_pdf_url']}")
