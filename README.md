# MYOB MCP Server

[![Primrose MCP](https://img.shields.io/badge/Primrose-MCP-blue)](https://primrose.dev/mcp/myob)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A Model Context Protocol (MCP) server for the MYOB AccountRight API. This server enables AI assistants to interact with MYOB accounting data, managing contacts, transactions, inventory, and payroll.

## Features

- **Company** - Access company files and information
- **Contacts** - Manage customers, suppliers, employees, and personal contacts
- **General Ledger** - Work with accounts, tax codes, jobs, categories, and journals
- **Sales** - Handle invoices, orders, quotes, and customer payments
- **Purchases** - Manage bills, orders, and supplier payments
- **Inventory** - Track items, adjustments, locations, and pricing
- **Banking** - Manage bank accounts and money transactions
- **Payroll** - Handle categories, timesheets, and superannuation

## Quick Start

The easiest way to get started is using the [Primrose SDK](https://github.com/primrose-ai/primrose-mcp):

```bash
npm install primrose-mcp
```

```typescript
import { createMCPClient } from 'primrose-mcp';

const client = createMCPClient('myob', {
  headers: {
    'X-MYOB-Access-Token': 'your-oauth-access-token',
    'X-MYOB-API-Key': 'your-api-key',
    'X-MYOB-Company-File-ID': 'your-company-file-guid'
  }
});
```

## Manual Installation

Clone and install dependencies:

```bash
git clone https://github.com/primrose-ai/primrose-mcp-myob.git
cd primrose-mcp-myob
npm install
```

## Configuration

### Required Headers

| Header | Description |
|--------|-------------|
| `X-MYOB-Access-Token` | OAuth 2.0 access token |
| `X-MYOB-API-Key` | Your MYOB API key |
| `X-MYOB-Company-File-ID` | Company file GUID |

### Optional Headers

| Header | Description |
|--------|-------------|
| `X-MYOB-Company-File-Username` | Username for company file access |
| `X-MYOB-Company-File-Password` | Password for company file access |

### Getting Your Credentials

1. Register at [MYOB Developer Portal](https://developer.myob.com/)
2. Create an application to get your API key
3. Implement OAuth 2.0 flow to get access tokens
4. List company files to get the file GUID

## Available Tools

### Company Tools
- `myob_list_company_files` - List all available company files
- `myob_get_company_info` - Get company information

### Contact Tools
- `myob_list_customers` - List all customers
- `myob_get_customer` - Get customer details
- `myob_create_customer` - Create a new customer
- `myob_update_customer` - Update a customer
- `myob_delete_customer` - Delete a customer
- `myob_list_suppliers` - List all suppliers
- `myob_get_supplier` - Get supplier details
- `myob_create_supplier` - Create a new supplier
- `myob_update_supplier` - Update a supplier
- `myob_delete_supplier` - Delete a supplier
- `myob_list_employees` - List all employees
- `myob_get_employee` - Get employee details
- `myob_create_employee` - Create a new employee
- `myob_update_employee` - Update an employee
- `myob_delete_employee` - Delete an employee

### General Ledger Tools
- `myob_list_accounts` - List all GL accounts
- `myob_get_account` - Get account details
- `myob_create_account` - Create a new account
- `myob_update_account` - Update an account
- `myob_delete_account` - Delete an account
- `myob_list_tax_codes` - List all tax codes
- `myob_list_jobs` - List all jobs
- `myob_create_job` - Create a new job
- `myob_list_general_journals` - List general journal entries
- `myob_create_general_journal` - Create a journal entry

### Sale Tools
- `myob_list_sale_invoices` - List sale invoices
- `myob_get_sale_invoice` - Get invoice details
- `myob_create_sale_invoice` - Create an invoice
- `myob_list_customer_payments` - List customer payments
- `myob_create_customer_payment` - Record a payment

### Purchase Tools
- `myob_list_purchase_bills` - List purchase bills
- `myob_get_purchase_bill` - Get bill details
- `myob_create_purchase_bill` - Create a bill
- `myob_list_supplier_payments` - List supplier payments
- `myob_create_supplier_payment` - Record a payment

### Inventory Tools
- `myob_list_inventory_items` - List inventory items
- `myob_get_inventory_item` - Get item details
- `myob_create_inventory_item` - Create an item
- `myob_update_inventory_item` - Update an item
- `myob_list_inventory_adjustments` - List adjustments
- `myob_create_inventory_adjustment` - Create an adjustment

### Banking Tools
- `myob_list_bank_accounts` - List bank accounts
- `myob_list_spend_money` - List spend money transactions
- `myob_create_spend_money` - Create spend transaction
- `myob_list_receive_money` - List receive money transactions
- `myob_create_receive_money` - Create receive transaction
- `myob_list_transfer_money` - List transfer transactions
- `myob_create_transfer_money` - Create a transfer

### Payroll Tools
- `myob_list_payroll_categories` - List payroll categories
- `myob_list_timesheets` - List timesheets
- `myob_create_timesheet` - Create a timesheet
- `myob_list_superannuation_funds` - List super funds

## Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Type check
npm run typecheck

# Lint
npm run lint
```

## Related Resources

- [Primrose SDK](https://github.com/primrose-ai/primrose-mcp) - Unified SDK for all Primrose MCP servers
- [MYOB AccountRight API](https://developer.myob.com/api/accountright/v2/)
- [MYOB Developer Portal](https://developer.myob.com/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
