# Changelog

## v1.0.0 — 2026-05-14

### MCP Server
- Native MCP support via streamable HTTP transport
- OAuth 2.0 with PKCE — no credentials shared with AI clients
- Tools: Documents, Search, Reports, Attributes, Clients, Suppliers, Reconciliation, Transactions

### API
- Full REST API at `https://api.wasabil.com/api`
- All 12 DTE types supported (33, 34, 39, 41, 46, 52, 56, 61, 110, 111, 112, 200)
- Bulk issuance: up to 100 documents per request
- Webhooks for document state changes
- Bank reconciliation endpoints
- OAuth 2.0 for multi-company integrations
