"""
Wasabil API — Emit a Factura de Compra (tipo 46) for foreign digital services

Use this to declare and recover VAT (IVA 19%) from services like
Google Ads, AWS, OpenAI, Zoom, LinkedIn Ads, Adobe, etc.

Requirements:
    pip install requests

Usage:
    WASABIL_TOKEN=wsb_live_... python emit_purchase_invoice.py
"""

import os
import requests

WASABIL_API = "https://api.wasabil.com/api"

# Common RUTs for foreign digital service providers in Chile
SUPPLIER_RUTS = {
    "google_ads":       "59.015.491-7",
    "google_workspace": "59.015.491-7",
    "meta_facebook":    "59.090.651-4",
    "aws":              "59.036.410-0",
    "openai":           "59.617.557-5",
    "zoom":             "59.209.260-7",
    "microsoft_365":    "76.354.771-8",
    "linkedin_ads":     "59.247.187-K",
    "adobe":            "59.101.797-0",
    "shopify":          "59.075.316-1",
}


def emit_purchase_invoice(
    supplier_rut: str,
    supplier_name: str,
    amount_clp: int,
    description: str,
    reference: str = None,
) -> dict:
    """
    Emit a Factura de Compra (tipo 46) for a foreign digital service charge.

    The amount should be in CLP. If the original charge was in USD,
    convert using the Banco Central exchange rate for the billing date.
    """
    payload = {
        "sii_document_type_code": 46,
        "issue": True,
        "payment_method": "contado",
        "receiver_rut": supplier_rut,
        "receiver_name": supplier_name,
        "details": [
            {"name": description, "price": amount_clp, "quantity": 1}
        ],
    }
    if reference:
        payload["invoice_reference"] = reference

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
    # Example: declare a Google Ads charge of USD 500 (converted to CLP)
    usd_amount = 500
    exchange_rate = 950  # CLP per USD — use Banco Central rate for billing date
    clp_amount = usd_amount * exchange_rate

    doc = emit_purchase_invoice(
        supplier_rut=SUPPLIER_RUTS["google_ads"],
        supplier_name="Google LLC",
        amount_clp=clp_amount,
        description=f"Google Ads — May 2026 (USD {usd_amount})",
        reference="GADS-2026-05",
    )

    print(f"UUID:  {doc['uuid']}")
    print(f"Total: CLP {doc.get('current_ntotal', clp_amount * 1.19):,.0f} (includes 19% IVA)")
    print(f"IVA recoverable: CLP {clp_amount * 0.19:,.0f}")
