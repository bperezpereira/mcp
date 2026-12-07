# Wasabil MCP Server

[![mcptry](https://mcptry.com/badge/io.github.bperezpereira/mcp)](https://mcptry.com/servers/io.github.bperezpereira/mcp)

Connect Claude, Cursor, or any MCP-compatible AI client to your Wasabil account. Issue Chilean electronic invoices (DTE/SII), reconcile bank payments, and manage clients — all through natural language.

**Wasabil is the first electronic invoicing platform in Chile with native MCP support.**

## Quick install

### Claude Code (CLI)

```bash
claude mcp add --transport http --scope user wasabil https://mcp.wasabil.com
```

Then open Claude Code, type `/mcp`, select `wasabil`, and choose **Authenticate**. A browser window will open — log in to your Wasabil account and authorize access.

### Claude.ai

1. Go to **Customize → Connectors** in claude.ai
2. Click **+** → **Add custom connector**
3. Name: `Wasabil` / URL: `https://mcp.wasabil.com`
4. Authorize with your Wasabil account

### Other MCP clients (Cursor, Windsurf, etc.)

Add a remote MCP server with URL `https://mcp.wasabil.com`. If your client asks for OAuth details:

| Field | Value |
|-------|-------|
| MCP Server URL | `https://mcp.wasabil.com` |
| Authorization URL | `https://app.wasabil.com/oauth/authorize` |
| Token URL | `https://api.wasabil.com/api/oauth/token` |
| Issuer | `https://api.wasabil.com` |
| Registration URL | `https://mcp.wasabil.com/oauth/register` |
| Client ID | `wasabil-mcp-server` |
| Client Secret | *(leave empty)* |
| Grant type | `authorization_code` |
| PKCE | `S256` (required) |
| Token endpoint auth method | `none` |

## What you can do

Once connected, your AI can:

| Tool | What it does |
|------|-------------|
| **Documents** | Issue invoices, boletas, credit notes, purchase invoices |
| **Search** | Query documents by folio, client, date, reference |
| **Reports** | Sales by month, product, client, or custom attribute |
| **Attributes** | Assign and filter custom metafields |
| **Clients** | Create and find document recipients |
| **Suppliers** | Manage suppliers for purchase invoices |
| **Reconciliation** | Link bank payments to documents |
| **Transactions** | Import bank statement movements |

### Example prompts

```
"Emite una boleta por $29.990 a nombre de Juan Pérez por suscripción mensual"

"Muéstrame las facturas emitidas esta semana"

"¿Cuáles son los documentos pendientes de conciliar?"

"Genera un reporte de ventas de mayo 2026 por cliente"

"Emite una nota de crédito para anular la factura folio 1234"
```

## Tools

This server (`https://mcp.wasabil.com`) exposes **90+ tools**. Names, titles and one-line descriptions below come from the live tool schema. Read-only tools are marked; the others create, update, delete or issue documents. A tool listed as read-only does not write data.

Ecommerce catalog tools (products, stock, prices and publications) are not part of this server.

### DTE / SII documents

Issue, calculate, query and report Chilean tax documents (DTE), including scheduled invoices.

| Name | Title | Description |
|------|-------|-------------|
| `calculate_document` | Calculate document totals (creates nothing) | Preview lines and totals (net, IVA, additional taxes, total) without saving, using a folio, or contacting the SII. *(read-only)* |
| `create_sale_invoice` | Create sales invoice (factura) | Create a sale invoice (code 33) or exempt sale invoice (code 34). |
| `create_sale_receipt` | Create sales receipt (boleta) | Create a sale receipt (code 39) or exempt sale receipt (code 41). |
| `create_purchase_invoice` | Create purchase invoice (factura de compra) | Create a purchase invoice (code 46) to declare expenses on foreign digital services and withhold IVA. |
| `create_credit_note` | Create credit note | Create a credit note (code 61) against a previously issued document. |
| `create_debit_note` | Create debit note | Create a debit note (code 56) to reverse a credit note or increase an invoice balance. |
| `create_dispatch_guide` | Create dispatch guide (guía de despacho) | Create a dispatch guide (code 52). |
| `create_export_invoice` | Create export invoice | Create an export invoice (code 110) for services to foreign clients. |
| `create_export_credit_note` | Create export credit note | Create an export credit note (code 112) against an export document. |
| `create_export_debit_note` | Create export debit note | Create an export debit note (code 111). |
| `create_third_honorarium_receipt` | Create third-party honorarium receipt (boleta de honorarios) | Create a third-party honorarium receipt (code 200) through the SII honorarios portal. |
| `issue_pending_or_failed_document` | Issue pending or failed document to the SII | Issue a pending document, or retry one that failed, to the SII. |
| `full_annulment` | Annul document with a credit note | Annul an issued document with a credit note (or the matching debit note when required). |
| `delete_document` | Delete unissued document | Delete a document that has not been issued. |
| `get_document` | Get document | Get one document by id or UUID. *(read-only)* |
| `get_documents` | Search documents | Search documents with filters such as folio, client, date or reference. *(read-only)* |
| `get_document_status` | Get document status | Get the issuance and SII status of a document. *(read-only)* |
| `get_sii_pub` | Look up a company in the SII public registry | Look up a company in the SII public registry. *(read-only)* |
| `report_documents` | Report on documents | Report on documents by period and other filters. *(read-only)* |
| `report_document_details` | Report on document line items | Report on document line items. *(read-only)* |
| `report_taxes` | Report on taxes | Report on taxes for a period. *(read-only)* |
| `list_taxes` | List taxes | List tax types available to the company. *(read-only)* |
| `create_programmed_sale_invoice` | Schedule recurring sales invoice | Create a template that issues a sale invoice on a schedule; nothing is issued at creation. |
| `create_programmed_purchase_invoice` | Schedule recurring purchase invoice | Create a template that issues a purchase invoice on a schedule; nothing is issued at creation. |
| `get_programmed_documents` | Search scheduled documents | Search scheduled (programmed) documents. *(read-only)* |
| `update_programmed_document` | Update scheduled document | Update a scheduled document's content or schedule. |
| `delete_programmed_document` | Delete scheduled document | Delete a scheduled document. |
| `set_programmed_document_status` | Pause or resume scheduled document | Pause or resume a scheduled document. |
| `skip_programmed_document_next_issuance` | Skip next scheduled issuance | Skip the next issuance date of a scheduled document. |
| `finish_programmed_document` | End scheduled document permanently | End a scheduled document so it issues no further invoices. |
| `dismiss_programmed_document_alert` | Dismiss scheduled document alert | Dismiss an alert on a scheduled document (for example a possible double issuance). |

### Receivables and payables

| Name | Title | Description |
|------|-------|-------------|
| `create_document_payment` | Record document payment | Record a payment against a document, including the payment method. |
| `get_document_balance` | Get creditable balance of a document | Get the creditable balance of a document. *(read-only)* |
| `list_document_payments` | List document payments | List payments recorded against documents. *(read-only)* |
| `list_document_financials` | Search documents by reconciliation status | Search documents by reconciliation status. *(read-only)* |

### Reconciliation

Link bank and other cash movements to documents. These tools record links in Wasabil; they do not move funds at the bank.

| Name | Title | Description |
|------|-------|-------------|
| `bulk_match_high_confidence` | Find high-confidence reconciliation matches | Return high-confidence matches for pending transactions in a range. *(read-only)* |
| `bulk_apply_reconciliations` | Apply reconciliations in bulk | Apply multiple reconciliations in one atomic transaction; if one fails, none are applied. |
| `get_reconciliation_summary` | Get reconciliation summary | Summary of pending and reconciled items. *(read-only)* |
| `get_reconciliation_workflow_guide` | Reconciliation workflow guide | Guide for the reconciliation workflow. *(read-only)* |
| `suggest_documents_for_transaction` | Suggest documents for a transaction | Suggest documents that may match a cash movement. *(read-only)* |
| `suggest_transactions_for_document` | Suggest transactions for a document | Suggest cash movements that may match a document. *(read-only)* |
| `link_document_to_transaction` | Link document to transaction | Link a document to a cash movement. |
| `unlink_document_from_transaction` | Unlink document from transaction | Remove a link between a document and a cash movement. |
| `list_transactions` | Search transactions | Search cash movements. *(read-only)* |
| `list_transaction_groups` | List transaction groups | List transaction groups. *(read-only)* |
| `list_trx_sources` | List transaction sources (bank accounts, cards, cash) | List transaction sources (bank accounts, cards and cash). *(read-only)* |
| `create_transaction` | Create transaction | Create a cash movement. |
| `bulk_create_transactions` | Create transactions in bulk | Create multiple cash movements, with duplicate detection. |
| `create_trx_source` | Create transaction source | Create a transaction source (account, card or similar). |
| `get_bulk_transactions_workflow_guide` | Bulk transactions workflow guide | Guide for bulk-creating cash movements. *(read-only)* |

### Supplier payments (CSV only, no funds moved)

These tools build a payment batch and a bank CSV. They do not transfer money.

| Name | Title | Description |
|------|-------|-------------|
| `validate_payment_batch` | Validate supplier payment batch | Validate batch items (supplier, amount, optional document) before creating the batch. *(read-only)* |
| `create_payment_batch` | Create supplier payment batch (bank CSV file, no funds moved) | Create a supplier payment batch (nómina) and return the bank CSV; no funds are moved. |
| `get_payment_batch_csv` | Get payment batch CSV | Get the CSV for an existing supplier payment batch. *(read-only)* |
| `list_expense_documents_for_payment` | List expense documents to pay | List expense documents that can be included in a payment batch. *(read-only)* |
| `get_supplier_bank_account` | Get supplier bank account | Get a supplier's registered bank account. *(read-only)* |
| `set_supplier_bank_account` | Set supplier bank account | Set or replace a supplier's bank account. |
| `bulk_upsert_supplier_bank_accounts` | Set supplier bank accounts in bulk | Bulk-load supplier bank accounts, identified by RUT. |

### Clients

| Name | Title | Description |
|------|-------|-------------|
| `find_clients` | Search clients | Search clients (receptores). *(read-only)* |
| `get_client` | Get client | Get one client. *(read-only)* |
| `create_clients` | Create clients | Create one or more clients (up to 50 per call). |
| `update_client` | Update client | Update mutable client fields (RUT and entity type cannot be changed). |
| `delete_client` | Delete client | Delete a client. |
| `create_client_address` | Add client address | Add an address to a client. |
| `update_client_address` | Update client address | Update a client's address. |
| `delete_client_address` | Delete client address | Delete a client's address. |
| `set_default_client_address` | Set default client address | Set a client's default address. |
| `create_client_giro` | Add client business activity (giro) | Add a business activity (giro) to a client. |
| `update_client_giro` | Update client business activity (giro) | Rename a client's giro. |
| `delete_client_giro` | Delete client business activity (giro) | Delete a client's giro. |
| `set_default_client_giro` | Set default client business activity (giro) | Set a client's default giro. |
| `set_client_metafields` | Set client custom fields | Set custom fields on a client. |
| `delete_client_metafields` | Delete client custom fields | Delete custom fields from a client. |

### Suppliers

| Name | Title | Description |
|------|-------|-------------|
| `find_suppliers` | Search suppliers | Search suppliers (proveedores). *(read-only)* |
| `get_supplier` | Get supplier | Get one supplier. *(read-only)* |
| `create_suppliers` | Create suppliers | Create one or more suppliers (up to 50 per call). |
| `update_supplier` | Update supplier | Update mutable supplier fields (RUT and entity type cannot be changed). |
| `delete_supplier` | Delete supplier | Delete a supplier. |
| `set_supplier_metafields` | Set supplier custom fields | Set custom fields on a supplier. |
| `delete_supplier_metafields` | Delete supplier custom fields | Delete custom fields from a supplier. |

### Transports

| Name | Title | Description |
|------|-------|-------------|
| `find_transports` | Search transports | Search saved transports (carrier, plate and driver). *(read-only)* |
| `create_transport` | Create transport | Save a transport (carrier, plate and driver). |

### Custom fields

| Name | Title | Description |
|------|-------|-------------|
| `get_metafield_definitions` | List custom field definitions | List the company's custom field (metafield) definitions. *(read-only)* |
| `create_metafield_definition` | Create custom field definition | Create a custom field definition (required before assigning a new key). |
| `set_document_metafields` | Set document custom fields | Set custom fields on a document. |
| `delete_document_metafields` | Delete document custom fields | Delete custom fields from a document. |

### Account and reference data

| Name | Title | Description |
|------|-------|-------------|
| `whoami` | Current user and company | Return the authenticated user and company for this MCP session. *(read-only)* |
| `get_account_profile` | Get company profile | Get the company's profile. *(read-only)* |
| `get_account_plan_status` | Get plan status | Get the company's subscription plan and status. *(read-only)* |
| `get_account_issuer_status` | Get issuer status | Get whether the company can issue documents and by which method. *(read-only)* |
| `get_account_integrations` | Get integrations | Get the company's integrations and their connection status. *(read-only)* |
| `list_countries` | List countries | List countries used in documents and parties. *(read-only)* |
| `list_currencies` | List currencies | List currencies. *(read-only)* |
| `search_locations` | Search comunas | Search Chilean comunas. *(read-only)* |
| `get_exchange_rate` | Get exchange rate | Get an exchange rate. *(read-only)* |

## REST API

If you prefer direct API integration, Wasabil exposes a full REST API:

```
Base URL: https://api.wasabil.com/api
Auth:     Bearer token (get yours at app.wasabil.com/api-tokens)
```

See [wasabil.com/developers](https://wasabil.com/developers/) for the full API reference, including:
- All DTE types (33, 34, 39, 41, 46, 52, 56, 61, 110, 111, 112, 200)
- Webhooks
- Bulk issuance (up to 100 documents per request)
- Bank reconciliation API
- OAuth 2.0 for multi-company integrations

Code examples are in the [`examples/`](examples/) folder.

## Requirements

- A Wasabil account ([wasabil.com](https://wasabil.com))
- Any plan (Growth, Full, or Unlimited) — MCP and API are available on all plans
- An MCP-compatible client (Claude Code, Claude.ai, Cursor, Windsurf, or any client supporting OAuth 2.0 + PKCE)

## Security

The MCP server uses **OAuth 2.0 with PKCE**. Your Wasabil credentials are never shared with the AI client — only a scoped access token tied to the specific company you authorize.

## Full documentation

- **MCP setup guide:** [app.wasabil.com/mcp-setup](https://app.wasabil.com/mcp-setup)
- **API reference:** [app.wasabil.com/api-docs](https://app.wasabil.com/api-docs)
- **Public developer docs:** [wasabil.com/developers](https://wasabil.com/developers/)

## Support

- [wasabil.com/contacto](https://wasabil.com/contacto/)
- support@wasabil.com

---

Wasabil is built in Santiago, Chile. Backed by Platanus Ventures and Start-Up Chile.
