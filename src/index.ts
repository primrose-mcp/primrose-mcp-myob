/**
 * MYOB MCP Server - Main Entry Point
 *
 * This file sets up the MCP server using Cloudflare's Agents SDK.
 * It supports both stateless (McpServer) and stateful (McpAgent) modes.
 *
 * MULTI-TENANT ARCHITECTURE:
 * Tenant credentials are parsed from request headers,
 * allowing a single server deployment to serve multiple customers.
 *
 * Required Headers:
 * - X-MYOB-Access-Token: OAuth 2.0 access token
 * - X-MYOB-API-Key: MYOB API key
 * - X-MYOB-Company-File-ID: Company file GUID (required for most operations)
 *
 * Optional Headers:
 * - X-MYOB-Company-File-Username: Company file username
 * - X-MYOB-Company-File-Password: Company file password
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { McpAgent } from 'agents/mcp';
import { createMyobClient } from './client.js';
import { registerAllTools } from './tools/index.js';
import { type Env, type TenantCredentials, parseTenantCredentials, validateCredentials } from './types/env.js';

// =============================================================================
// MCP Server Configuration
// =============================================================================

const SERVER_NAME = 'myob-mcp-server';
const SERVER_VERSION = '1.0.0';

// =============================================================================
// MCP Agent (Stateful - uses Durable Objects)
// =============================================================================

/**
 * McpAgent provides stateful MCP sessions backed by Durable Objects.
 *
 * NOTE: For multi-tenant deployments, use the stateless mode (Option 2) instead.
 * The stateful McpAgent is better suited for single-tenant deployments where
 * credentials can be stored as wrangler secrets.
 *
 * @deprecated For multi-tenant support, use stateless mode with per-request credentials
 */
export class MyobMcpAgent extends McpAgent<Env> {
  server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION,
  });

  async init() {
    throw new Error(
      'Stateful mode (McpAgent) is not supported for multi-tenant deployments. ' +
        'Use the stateless /mcp endpoint with X-MYOB-* headers instead.'
    );
  }
}

// =============================================================================
// Stateless MCP Server (Recommended - no Durable Objects needed)
// =============================================================================

/**
 * Creates a stateless MCP server instance with tenant-specific credentials.
 *
 * MULTI-TENANT: Each request provides credentials via headers, allowing
 * a single server deployment to serve multiple tenants.
 *
 * @param credentials - Tenant credentials parsed from request headers
 */
function createStatelessServer(credentials: TenantCredentials): McpServer {
  const server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION,
  });

  // Create client with tenant-specific credentials
  const client = createMyobClient(credentials);

  // Register all MYOB tools
  registerAllTools(server, client);

  // Test connection tool
  server.tool('myob_test_connection', 'Test the connection to the MYOB API', {}, async () => {
    try {
      const result = await client.testConnection();
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text',
            text: `Connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
          },
        ],
        isError: true,
      };
    }
  });

  return server;
}

// =============================================================================
// Worker Export
// =============================================================================

export default {
  /**
   * Main fetch handler for the Worker
   */
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // Health check endpoint
    if (url.pathname === '/health') {
      return new Response(JSON.stringify({ status: 'ok', server: SERVER_NAME, version: SERVER_VERSION }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // ==========================================================================
    // Stateless MCP with Streamable HTTP (Recommended for multi-tenant)
    // ==========================================================================
    if (url.pathname === '/mcp' && request.method === 'POST') {
      // Parse tenant credentials from request headers
      const credentials = parseTenantCredentials(request);

      // Validate credentials are present
      try {
        validateCredentials(credentials);
      } catch (error) {
        return new Response(
          JSON.stringify({
            error: 'Unauthorized',
            message: error instanceof Error ? error.message : 'Invalid credentials',
            required_headers: ['X-MYOB-Access-Token', 'X-MYOB-API-Key'],
          }),
          {
            status: 401,
            headers: { 'Content-Type': 'application/json' },
          }
        );
      }

      // Create server with tenant-specific credentials
      const server = createStatelessServer(credentials);

      // Import and use createMcpHandler for streamable HTTP
      const { createMcpHandler } = await import('agents/mcp');
      const handler = createMcpHandler(server);
      return handler(request, env, ctx);
    }

    // SSE endpoint for legacy clients
    if (url.pathname === '/sse') {
      return new Response('SSE endpoint requires Durable Objects. Enable in wrangler.jsonc.', {
        status: 501,
      });
    }

    // Default response
    return new Response(
      JSON.stringify({
        name: SERVER_NAME,
        version: SERVER_VERSION,
        description: 'MYOB AccountRight MCP Server',
        endpoints: {
          mcp: '/mcp (POST) - Streamable HTTP MCP endpoint',
          health: '/health - Health check',
        },
        authentication: {
          description: 'Pass tenant credentials via request headers',
          required_headers: {
            'X-MYOB-Access-Token': 'OAuth 2.0 access token',
            'X-MYOB-API-Key': 'MYOB API key',
            'X-MYOB-Company-File-ID': 'Company file GUID (required for most operations)',
          },
          optional_headers: {
            'X-MYOB-Company-File-Username': 'Company file username',
            'X-MYOB-Company-File-Password': 'Company file password',
          },
        },
        tools: [
          'myob_test_connection',
          'myob_list_company_files',
          'myob_get_company_info',
          // Contacts
          'myob_list_customers',
          'myob_get_customer',
          'myob_create_customer',
          'myob_update_customer',
          'myob_delete_customer',
          'myob_list_suppliers',
          'myob_get_supplier',
          'myob_create_supplier',
          'myob_update_supplier',
          'myob_delete_supplier',
          'myob_list_employees',
          'myob_get_employee',
          'myob_create_employee',
          'myob_update_employee',
          'myob_delete_employee',
          'myob_list_personal_contacts',
          'myob_get_personal_contact',
          // General Ledger
          'myob_list_accounts',
          'myob_get_account',
          'myob_create_account',
          'myob_update_account',
          'myob_delete_account',
          'myob_list_tax_codes',
          'myob_get_tax_code',
          'myob_list_jobs',
          'myob_get_job',
          'myob_create_job',
          'myob_update_job',
          'myob_delete_job',
          'myob_list_categories',
          'myob_get_category',
          'myob_list_general_journals',
          'myob_get_general_journal',
          'myob_create_general_journal',
          'myob_delete_general_journal',
          'myob_list_journal_transactions',
          // Sales
          'myob_list_sale_invoices',
          'myob_get_sale_invoice',
          'myob_create_sale_invoice',
          'myob_delete_sale_invoice',
          'myob_list_sale_orders',
          'myob_get_sale_order',
          'myob_list_sale_quotes',
          'myob_get_sale_quote',
          'myob_list_customer_payments',
          'myob_get_customer_payment',
          'myob_create_customer_payment',
          'myob_delete_customer_payment',
          // Purchases
          'myob_list_purchase_bills',
          'myob_get_purchase_bill',
          'myob_create_purchase_bill',
          'myob_delete_purchase_bill',
          'myob_list_purchase_orders',
          'myob_get_purchase_order',
          'myob_list_supplier_payments',
          'myob_get_supplier_payment',
          'myob_create_supplier_payment',
          'myob_delete_supplier_payment',
          // Inventory
          'myob_list_inventory_items',
          'myob_get_inventory_item',
          'myob_create_inventory_item',
          'myob_update_inventory_item',
          'myob_delete_inventory_item',
          'myob_list_inventory_adjustments',
          'myob_get_inventory_adjustment',
          'myob_create_inventory_adjustment',
          'myob_list_inventory_locations',
          'myob_get_inventory_location',
          'myob_list_item_price_matrix',
          // Banking
          'myob_list_bank_accounts',
          'myob_get_bank_account',
          'myob_list_spend_money',
          'myob_get_spend_money',
          'myob_create_spend_money',
          'myob_delete_spend_money',
          'myob_list_receive_money',
          'myob_get_receive_money',
          'myob_create_receive_money',
          'myob_delete_receive_money',
          'myob_list_transfer_money',
          'myob_get_transfer_money',
          'myob_create_transfer_money',
          'myob_delete_transfer_money',
          // Payroll
          'myob_list_payroll_categories',
          'myob_list_payroll_wage_categories',
          'myob_list_payroll_entitlement_categories',
          'myob_list_payroll_deduction_categories',
          'myob_list_payroll_superannuation_categories',
          'myob_list_superannuation_funds',
          'myob_get_superannuation_fund',
          'myob_list_employment_classifications',
          'myob_get_employment_classification',
          'myob_list_timesheets',
          'myob_get_timesheet',
          'myob_create_timesheet',
          'myob_delete_timesheet',
        ],
      }),
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );
  },
};
