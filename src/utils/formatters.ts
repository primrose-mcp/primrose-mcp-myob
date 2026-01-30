/**
 * Response Formatting Utilities
 *
 * Helpers for formatting tool responses in JSON or Markdown.
 */

import type {
  Account,
  Customer,
  Employee,
  InventoryItem,
  PaginatedResponse,
  PurchaseBill,
  ResponseFormat,
  SaleInvoice,
  Supplier,
} from '../types/entities.js';
import { ApiError, formatErrorForLogging } from './errors.js';

/**
 * MCP tool response type
 * Note: Index signature required for MCP SDK 1.25+ compatibility
 */
export interface ToolResponse {
  [key: string]: unknown;
  content: Array<{ type: 'text'; text: string }>;
  isError?: boolean;
}

/**
 * Format a successful response
 */
export function formatResponse(data: unknown, format: ResponseFormat, entityType: string): ToolResponse {
  if (format === 'markdown') {
    return {
      content: [{ type: 'text', text: formatAsMarkdown(data, entityType) }],
    };
  }
  return {
    content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
  };
}

/**
 * Format an error response
 */
export function formatError(error: unknown): ToolResponse {
  const errorInfo = formatErrorForLogging(error);

  let message: string;
  if (error instanceof ApiError) {
    message = `Error: ${error.message}`;
    if (error.retryable) {
      message += ' (retryable)';
    }
  } else if (error instanceof Error) {
    message = `Error: ${error.message}`;
  } else {
    message = `Error: ${String(error)}`;
  }

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify({ error: message, details: errorInfo }, null, 2),
      },
    ],
    isError: true,
  };
}

/**
 * Format data as Markdown
 */
function formatAsMarkdown(data: unknown, entityType: string): string {
  if (isPaginatedResponse(data)) {
    return formatPaginatedAsMarkdown(data, entityType);
  }

  if (Array.isArray(data)) {
    return formatArrayAsMarkdown(data, entityType);
  }

  if (typeof data === 'object' && data !== null) {
    return formatObjectAsMarkdown(data as Record<string, unknown>, entityType);
  }

  return String(data);
}

/**
 * Type guard for paginated response
 */
function isPaginatedResponse(data: unknown): data is PaginatedResponse<unknown> {
  return (
    typeof data === 'object' &&
    data !== null &&
    'items' in data &&
    Array.isArray((data as PaginatedResponse<unknown>).items)
  );
}

/**
 * Format paginated response as Markdown
 */
function formatPaginatedAsMarkdown(data: PaginatedResponse<unknown>, entityType: string): string {
  const lines: string[] = [];

  lines.push(`## ${capitalize(entityType)}`);
  lines.push('');
  lines.push(`**Showing:** ${data.count} items`);

  if (data.nextPageLink) {
    lines.push('**More available:** Yes');
  }
  lines.push('');

  if (data.items.length === 0) {
    lines.push('_No items found._');
    return lines.join('\n');
  }

  // Format items based on entity type
  switch (entityType) {
    case 'customers':
      lines.push(formatCustomersTable(data.items as Customer[]));
      break;
    case 'suppliers':
      lines.push(formatSuppliersTable(data.items as Supplier[]));
      break;
    case 'employees':
      lines.push(formatEmployeesTable(data.items as Employee[]));
      break;
    case 'accounts':
      lines.push(formatAccountsTable(data.items as Account[]));
      break;
    case 'invoices':
    case 'saleInvoices':
      lines.push(formatSaleInvoicesTable(data.items as SaleInvoice[]));
      break;
    case 'bills':
    case 'purchaseBills':
      lines.push(formatPurchaseBillsTable(data.items as PurchaseBill[]));
      break;
    case 'items':
    case 'inventoryItems':
      lines.push(formatInventoryItemsTable(data.items as InventoryItem[]));
      break;
    default:
      lines.push(formatGenericTable(data.items));
  }

  return lines.join('\n');
}

/**
 * Format customers as Markdown table
 */
function formatCustomersTable(customers: Customer[]): string {
  const lines: string[] = [];
  lines.push('| Display ID | Name | Email | Phone | Balance |');
  lines.push('|---|---|---|---|---|');

  for (const customer of customers) {
    const name = customer.companyName || `${customer.firstName || ''} ${customer.lastName || ''}`.trim() || '-';
    const email = customer.addresses?.[0]?.email || '-';
    const phone = customer.addresses?.[0]?.phone1 || '-';
    const balance = customer.currentBalance !== undefined ? `$${customer.currentBalance.toFixed(2)}` : '-';
    lines.push(`| ${customer.displayId} | ${name} | ${email} | ${phone} | ${balance} |`);
  }

  return lines.join('\n');
}

/**
 * Format suppliers as Markdown table
 */
function formatSuppliersTable(suppliers: Supplier[]): string {
  const lines: string[] = [];
  lines.push('| Display ID | Name | Email | Phone | Balance |');
  lines.push('|---|---|---|---|---|');

  for (const supplier of suppliers) {
    const name = supplier.companyName || `${supplier.firstName || ''} ${supplier.lastName || ''}`.trim() || '-';
    const email = supplier.addresses?.[0]?.email || '-';
    const phone = supplier.addresses?.[0]?.phone1 || '-';
    const balance = supplier.currentBalance !== undefined ? `$${supplier.currentBalance.toFixed(2)}` : '-';
    lines.push(`| ${supplier.displayId} | ${name} | ${email} | ${phone} | ${balance} |`);
  }

  return lines.join('\n');
}

/**
 * Format employees as Markdown table
 */
function formatEmployeesTable(employees: Employee[]): string {
  const lines: string[] = [];
  lines.push('| Display ID | Name | Status | Start Date |');
  lines.push('|---|---|---|---|');

  for (const employee of employees) {
    const name = `${employee.firstName || ''} ${employee.lastName || ''}`.trim() || '-';
    const status = employee.employmentStatus || (employee.isActive ? 'Active' : 'Inactive');
    lines.push(`| ${employee.displayId} | ${name} | ${status} | ${employee.startDate || '-'} |`);
  }

  return lines.join('\n');
}

/**
 * Format accounts as Markdown table
 */
function formatAccountsTable(accounts: Account[]): string {
  const lines: string[] = [];
  lines.push('| Display ID | Name | Type | Classification | Balance |');
  lines.push('|---|---|---|---|---|');

  for (const account of accounts) {
    const balance = account.currentBalance !== undefined ? `$${account.currentBalance.toFixed(2)}` : '-';
    lines.push(
      `| ${account.displayId} | ${account.name} | ${account.type || '-'} | ${account.classification || '-'} | ${balance} |`
    );
  }

  return lines.join('\n');
}

/**
 * Format sale invoices as Markdown table
 */
function formatSaleInvoicesTable(invoices: SaleInvoice[]): string {
  const lines: string[] = [];
  lines.push('| Number | Customer | Date | Total | Balance Due | Status |');
  lines.push('|---|---|---|---|---|---|');

  for (const invoice of invoices) {
    const customerName = invoice.customer?.name || '-';
    const total = invoice.totalAmount !== undefined ? `$${invoice.totalAmount.toFixed(2)}` : '-';
    const balance = invoice.balanceDueAmount !== undefined ? `$${invoice.balanceDueAmount.toFixed(2)}` : '-';
    lines.push(
      `| ${invoice.number || '-'} | ${customerName} | ${invoice.date} | ${total} | ${balance} | ${invoice.status || '-'} |`
    );
  }

  return lines.join('\n');
}

/**
 * Format purchase bills as Markdown table
 */
function formatPurchaseBillsTable(bills: PurchaseBill[]): string {
  const lines: string[] = [];
  lines.push('| Number | Supplier | Date | Total | Balance Due | Status |');
  lines.push('|---|---|---|---|---|---|');

  for (const bill of bills) {
    const supplierName = bill.supplier?.name || '-';
    const total = bill.totalAmount !== undefined ? `$${bill.totalAmount.toFixed(2)}` : '-';
    const balance = bill.balanceDueAmount !== undefined ? `$${bill.balanceDueAmount.toFixed(2)}` : '-';
    lines.push(
      `| ${bill.number || '-'} | ${supplierName} | ${bill.date} | ${total} | ${balance} | ${bill.status || '-'} |`
    );
  }

  return lines.join('\n');
}

/**
 * Format inventory items as Markdown table
 */
function formatInventoryItemsTable(items: InventoryItem[]): string {
  const lines: string[] = [];
  lines.push('| Number | Name | On Hand | Available | Avg Cost | Value |');
  lines.push('|---|---|---|---|---|---|');

  for (const item of items) {
    const avgCost = item.averageCost !== undefined ? `$${item.averageCost.toFixed(2)}` : '-';
    const value = item.currentValue !== undefined ? `$${item.currentValue.toFixed(2)}` : '-';
    lines.push(
      `| ${item.number || '-'} | ${item.name} | ${item.quantityOnHand ?? '-'} | ${item.quantityAvailable ?? '-'} | ${avgCost} | ${value} |`
    );
  }

  return lines.join('\n');
}

/**
 * Format a generic array as Markdown table
 */
function formatGenericTable(items: unknown[]): string {
  if (items.length === 0) return '_No items_';

  const first = items[0] as Record<string, unknown>;
  const keys = Object.keys(first).slice(0, 5); // Limit columns

  const lines: string[] = [];
  lines.push(`| ${keys.join(' | ')} |`);
  lines.push(`|${keys.map(() => '---').join('|')}|`);

  for (const item of items) {
    const record = item as Record<string, unknown>;
    const values = keys.map((k) => String(record[k] ?? '-'));
    lines.push(`| ${values.join(' | ')} |`);
  }

  return lines.join('\n');
}

/**
 * Format an array as Markdown
 */
function formatArrayAsMarkdown(_data: unknown[], _entityType: string): string {
  return formatGenericTable(_data);
}

/**
 * Format a single object as Markdown
 */
function formatObjectAsMarkdown(data: Record<string, unknown>, entityType: string): string {
  const lines: string[] = [];
  lines.push(`## ${capitalize(entityType.replace(/s$/, ''))}`);
  lines.push('');

  for (const [key, value] of Object.entries(data)) {
    if (value === null || value === undefined) continue;

    if (typeof value === 'object') {
      lines.push(`**${formatKey(key)}:**`);
      lines.push('```json');
      lines.push(JSON.stringify(value, null, 2));
      lines.push('```');
    } else {
      lines.push(`**${formatKey(key)}:** ${value}`);
    }
  }

  return lines.join('\n');
}

/**
 * Capitalize first letter
 */
function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Format a key for display (camelCase to Title Case)
 */
function formatKey(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
}
