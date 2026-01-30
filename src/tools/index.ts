/**
 * MYOB MCP Tools Registration
 *
 * Registers all MYOB AccountRight API tools with the MCP server.
 */

import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { MyobClient } from '../client.js';
import type { ResponseFormat } from '../types/entities.js';
import { formatError, formatResponse } from '../utils/formatters.js';

/**
 * Common pagination schema for list operations
 */
const paginationSchema = {
  top: z.number().optional().describe('Number of records to return (default: 20, max: 100)'),
  skip: z.number().optional().describe('Number of records to skip (for pagination)'),
  filter: z.string().optional().describe('OData filter expression'),
  orderBy: z.string().optional().describe('Field to order by'),
  format: z.enum(['json', 'markdown']).optional().describe('Response format'),
};

/**
 * Register all MYOB tools with the MCP server
 */
export function registerAllTools(server: McpServer, client: MyobClient): void {
  registerCompanyTools(server, client);
  registerContactTools(server, client);
  registerGeneralLedgerTools(server, client);
  registerSaleTools(server, client);
  registerPurchaseTools(server, client);
  registerInventoryTools(server, client);
  registerBankingTools(server, client);
  registerPayrollTools(server, client);
}

// =============================================================================
// Company Tools
// =============================================================================

function registerCompanyTools(server: McpServer, client: MyobClient): void {
  server.tool(
    'myob_list_company_files',
    'List all MYOB company files available to the authenticated user',
    { format: z.enum(['json', 'markdown']).optional().describe('Response format') },
    async ({ format = 'json' }) => {
      try {
        const files = await client.listCompanyFiles();
        return formatResponse({ items: files, count: files.length }, format as ResponseFormat, 'companyFiles');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_get_company_info',
    'Get company information for the current company file',
    { format: z.enum(['json', 'markdown']).optional().describe('Response format') },
    async ({ format = 'json' }) => {
      try {
        const info = await client.getCompanyInfo();
        return formatResponse(info, format as ResponseFormat, 'company');
      } catch (error) {
        return formatError(error);
      }
    }
  );
}

// =============================================================================
// Contact Tools (Customers, Suppliers, Employees, Personal)
// =============================================================================

function registerContactTools(server: McpServer, client: MyobClient): void {
  // Customers
  server.tool('myob_list_customers', 'List all customers', paginationSchema, async (params) => {
    try {
      const result = await client.listCustomers({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'customers');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_customer',
    'Get a specific customer by UID',
    {
      uid: z.string().describe('Customer unique identifier'),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async ({ uid, format = 'json' }) => {
      try {
        const customer = await client.getCustomer(uid);
        return formatResponse(customer, format as ResponseFormat, 'customer');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_customer',
    'Create a new customer',
    {
      companyName: z.string().optional().describe('Company name'),
      firstName: z.string().optional().describe('First name'),
      lastName: z.string().optional().describe('Last name'),
      displayId: z.string().describe('Customer display ID (card ID)'),
      isIndividual: z.boolean().optional().describe('Whether customer is an individual'),
      isActive: z.boolean().optional().default(true).describe('Whether customer is active'),
      email: z.string().optional().describe('Email address'),
      phone: z.string().optional().describe('Phone number'),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const customer = await client.createCustomer({
          companyName: params.companyName,
          firstName: params.firstName,
          lastName: params.lastName,
          displayId: params.displayId,
          isIndividual: params.isIndividual,
          isActive: params.isActive ?? true,
          addresses: params.email || params.phone ? [{ email: params.email, phone1: params.phone }] : undefined,
        });
        return formatResponse(customer, (params.format || 'json') as ResponseFormat, 'customer');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_update_customer',
    'Update an existing customer',
    {
      uid: z.string().describe('Customer UID'),
      companyName: z.string().optional(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      isActive: z.boolean().optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const customer = await client.updateCustomer(params.uid, {
          companyName: params.companyName,
          firstName: params.firstName,
          lastName: params.lastName,
          isActive: params.isActive,
        });
        return formatResponse(customer, (params.format || 'json') as ResponseFormat, 'customer');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_delete_customer',
    'Delete a customer',
    { uid: z.string().describe('Customer UID') },
    async ({ uid }) => {
      try {
        await client.deleteCustomer(uid);
        return { content: [{ type: 'text' as const, text: `Customer ${uid} deleted successfully` }] };
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Suppliers
  server.tool('myob_list_suppliers', 'List all suppliers', paginationSchema, async (params) => {
    try {
      const result = await client.listSuppliers({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'suppliers');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_supplier',
    'Get a specific supplier by UID',
    {
      uid: z.string().describe('Supplier UID'),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async ({ uid, format = 'json' }) => {
      try {
        const supplier = await client.getSupplier(uid);
        return formatResponse(supplier, format as ResponseFormat, 'supplier');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_supplier',
    'Create a new supplier',
    {
      companyName: z.string().optional().describe('Company name'),
      firstName: z.string().optional().describe('First name'),
      lastName: z.string().optional().describe('Last name'),
      displayId: z.string().describe('Supplier display ID'),
      isActive: z.boolean().optional().default(true),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const supplier = await client.createSupplier({
          companyName: params.companyName,
          firstName: params.firstName,
          lastName: params.lastName,
          displayId: params.displayId,
          isActive: params.isActive ?? true,
        });
        return formatResponse(supplier, (params.format || 'json') as ResponseFormat, 'supplier');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_update_supplier',
    'Update an existing supplier',
    {
      uid: z.string().describe('Supplier UID'),
      companyName: z.string().optional(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      isActive: z.boolean().optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const supplier = await client.updateSupplier(params.uid, {
          companyName: params.companyName,
          firstName: params.firstName,
          lastName: params.lastName,
          isActive: params.isActive,
        });
        return formatResponse(supplier, (params.format || 'json') as ResponseFormat, 'supplier');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_supplier', 'Delete a supplier', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteSupplier(uid);
      return { content: [{ type: 'text' as const, text: `Supplier ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });

  // Employees
  server.tool('myob_list_employees', 'List all employees', paginationSchema, async (params) => {
    try {
      const result = await client.listEmployees({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'employees');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_employee',
    'Get a specific employee by UID',
    {
      uid: z.string().describe('Employee UID'),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async ({ uid, format = 'json' }) => {
      try {
        const employee = await client.getEmployee(uid);
        return formatResponse(employee, format as ResponseFormat, 'employee');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_employee',
    'Create a new employee',
    {
      firstName: z.string().describe('First name'),
      lastName: z.string().describe('Last name'),
      displayId: z.string().describe('Employee display ID'),
      isActive: z.boolean().optional().default(true),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const employee = await client.createEmployee({
          firstName: params.firstName,
          lastName: params.lastName,
          displayId: params.displayId,
          isActive: params.isActive ?? true,
        });
        return formatResponse(employee, (params.format || 'json') as ResponseFormat, 'employee');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_update_employee',
    'Update an existing employee',
    {
      uid: z.string().describe('Employee UID'),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      isActive: z.boolean().optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const employee = await client.updateEmployee(params.uid, {
          firstName: params.firstName,
          lastName: params.lastName,
          isActive: params.isActive,
        });
        return formatResponse(employee, (params.format || 'json') as ResponseFormat, 'employee');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_employee', 'Delete an employee', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteEmployee(uid);
      return { content: [{ type: 'text' as const, text: `Employee ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });

  // Personal Contacts
  server.tool('myob_list_personal_contacts', 'List all personal contacts', paginationSchema, async (params) => {
    try {
      const result = await client.listPersonalContacts({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'personalContacts');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_personal_contact',
    'Get a specific personal contact by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const contact = await client.getPersonalContact(uid);
        return formatResponse(contact, format as ResponseFormat, 'personalContact');
      } catch (error) {
        return formatError(error);
      }
    }
  );
}

// =============================================================================
// General Ledger Tools (Accounts, TaxCodes, Jobs, Categories, Journals)
// =============================================================================

function registerGeneralLedgerTools(server: McpServer, client: MyobClient): void {
  // Accounts
  server.tool('myob_list_accounts', 'List all general ledger accounts', paginationSchema, async (params) => {
    try {
      const result = await client.listAccounts({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'accounts');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_account',
    'Get a specific account by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const account = await client.getAccount(uid);
        return formatResponse(account, format as ResponseFormat, 'account');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_account',
    'Create a new general ledger account',
    {
      displayId: z.string().describe('Account number (e.g., "1-1100")'),
      name: z.string().describe('Account name'),
      classification: z.string().describe('Account classification (Asset, Liability, Equity, Income, CostOfSales, Expense)'),
      type: z.string().describe('Account type (Bank, AccountReceivable, OtherCurrentAsset, etc.)'),
      description: z.string().optional(),
      isActive: z.boolean().optional().default(true),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const account = await client.createAccount({
          displayId: params.displayId,
          name: params.name,
          classification: params.classification,
          type: params.type,
          description: params.description,
          isActive: params.isActive ?? true,
        });
        return formatResponse(account, (params.format || 'json') as ResponseFormat, 'account');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_update_account',
    'Update an existing account',
    {
      uid: z.string(),
      name: z.string().optional(),
      description: z.string().optional(),
      isActive: z.boolean().optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const account = await client.updateAccount(params.uid, {
          name: params.name,
          description: params.description,
          isActive: params.isActive,
        });
        return formatResponse(account, (params.format || 'json') as ResponseFormat, 'account');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_account', 'Delete an account', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteAccount(uid);
      return { content: [{ type: 'text' as const, text: `Account ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });

  // Tax Codes
  server.tool('myob_list_tax_codes', 'List all tax codes', paginationSchema, async (params) => {
    try {
      const result = await client.listTaxCodes({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'taxCodes');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_tax_code',
    'Get a specific tax code by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const taxCode = await client.getTaxCode(uid);
        return formatResponse(taxCode, format as ResponseFormat, 'taxCode');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Jobs
  server.tool('myob_list_jobs', 'List all jobs', paginationSchema, async (params) => {
    try {
      const result = await client.listJobs({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'jobs');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_job',
    'Get a specific job by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const job = await client.getJob(uid);
        return formatResponse(job, format as ResponseFormat, 'job');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_job',
    'Create a new job',
    {
      name: z.string().describe('Job name'),
      number: z.string().optional().describe('Job number'),
      description: z.string().optional(),
      isActive: z.boolean().optional().default(true),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const job = await client.createJob({
          name: params.name,
          number: params.number,
          description: params.description,
          isActive: params.isActive ?? true,
        });
        return formatResponse(job, (params.format || 'json') as ResponseFormat, 'job');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_update_job',
    'Update an existing job',
    {
      uid: z.string(),
      name: z.string().optional(),
      description: z.string().optional(),
      isActive: z.boolean().optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const job = await client.updateJob(params.uid, {
          name: params.name,
          description: params.description,
          isActive: params.isActive,
        });
        return formatResponse(job, (params.format || 'json') as ResponseFormat, 'job');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_job', 'Delete a job', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteJob(uid);
      return { content: [{ type: 'text' as const, text: `Job ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });

  // Categories
  server.tool('myob_list_categories', 'List all categories', paginationSchema, async (params) => {
    try {
      const result = await client.listCategories({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'categories');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_category',
    'Get a specific category by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const category = await client.getCategory(uid);
        return formatResponse(category, format as ResponseFormat, 'category');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // General Journals
  server.tool('myob_list_general_journals', 'List all general journal entries', paginationSchema, async (params) => {
    try {
      const result = await client.listGeneralJournals({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'generalJournals');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_general_journal',
    'Get a specific general journal by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const journal = await client.getGeneralJournal(uid);
        return formatResponse(journal, format as ResponseFormat, 'generalJournal');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_general_journal',
    'Create a new general journal entry',
    {
      dateOccurred: z.string().describe('Date of journal entry (YYYY-MM-DD)'),
      memo: z.string().optional().describe('Journal memo'),
      lines: z.string().describe('JSON string of journal lines array with account, amount, isCredit'),
      isTaxInclusive: z.boolean().optional().default(false),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const lines = JSON.parse(params.lines);
        const journal = await client.createGeneralJournal({
          dateOccurred: params.dateOccurred,
          memo: params.memo,
          isTaxInclusive: params.isTaxInclusive,
          lines,
        });
        return formatResponse(journal, (params.format || 'json') as ResponseFormat, 'generalJournal');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_general_journal', 'Delete a general journal entry', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteGeneralJournal(uid);
      return { content: [{ type: 'text' as const, text: `General journal ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });

  // Journal Transactions (read-only)
  server.tool('myob_list_journal_transactions', 'List all journal transactions', paginationSchema, async (params) => {
    try {
      const result = await client.listJournalTransactions({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'journalTransactions');
    } catch (error) {
      return formatError(error);
    }
  });
}

// =============================================================================
// Sale Tools (Invoices, Orders, Quotes, Payments)
// =============================================================================

function registerSaleTools(server: McpServer, client: MyobClient): void {
  // Sale Invoices
  server.tool(
    'myob_list_sale_invoices',
    'List all sale invoices',
    {
      ...paginationSchema,
      invoiceType: z.enum(['Item', 'Service', 'Professional', 'TimeBilling', 'Miscellaneous']).optional()
        .describe('Invoice type filter'),
    },
    async (params) => {
      try {
        const result = await client.listSaleInvoices(
          { top: params.top, skip: params.skip, filter: params.filter, orderBy: params.orderBy },
          params.invoiceType
        );
        return formatResponse(result, (params.format || 'json') as ResponseFormat, 'saleInvoices');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_get_sale_invoice',
    'Get a specific sale invoice by UID',
    {
      uid: z.string(),
      invoiceType: z.enum(['Item', 'Service', 'Professional', 'TimeBilling', 'Miscellaneous']).optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async ({ uid, invoiceType, format = 'json' }) => {
      try {
        const invoice = await client.getSaleInvoice(uid, invoiceType);
        return formatResponse(invoice, format as ResponseFormat, 'saleInvoice');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_sale_invoice',
    'Create a new sale invoice',
    {
      invoiceType: z.enum(['Item', 'Service']).describe('Invoice type'),
      customerUid: z.string().describe('Customer UID'),
      date: z.string().describe('Invoice date (YYYY-MM-DD)'),
      lines: z.string().describe('JSON string of invoice lines'),
      isTaxInclusive: z.boolean().optional().default(true),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const lines = JSON.parse(params.lines);
        const invoice = await client.createSaleInvoice(
          {
            customer: { uid: params.customerUid },
            date: params.date,
            isTaxInclusive: params.isTaxInclusive,
            lines,
          },
          params.invoiceType
        );
        return formatResponse(invoice, (params.format || 'json') as ResponseFormat, 'saleInvoice');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_delete_sale_invoice',
    'Delete a sale invoice',
    {
      uid: z.string(),
      invoiceType: z.enum(['Item', 'Service', 'Professional', 'TimeBilling', 'Miscellaneous']).optional(),
    },
    async ({ uid, invoiceType }) => {
      try {
        await client.deleteSaleInvoice(uid, invoiceType);
        return { content: [{ type: 'text' as const, text: `Sale invoice ${uid} deleted successfully` }] };
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Sale Orders
  server.tool(
    'myob_list_sale_orders',
    'List all sale orders',
    {
      ...paginationSchema,
      orderType: z.enum(['Item', 'Service', 'Professional', 'TimeBilling', 'Miscellaneous']).optional(),
    },
    async (params) => {
      try {
        const result = await client.listSaleOrders(
          { top: params.top, skip: params.skip, filter: params.filter, orderBy: params.orderBy },
          params.orderType
        );
        return formatResponse(result, (params.format || 'json') as ResponseFormat, 'saleOrders');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_get_sale_order',
    'Get a specific sale order by UID',
    {
      uid: z.string(),
      orderType: z.enum(['Item', 'Service', 'Professional', 'TimeBilling', 'Miscellaneous']).optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async ({ uid, orderType, format = 'json' }) => {
      try {
        const order = await client.getSaleOrder(uid, orderType);
        return formatResponse(order, format as ResponseFormat, 'saleOrder');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Sale Quotes
  server.tool(
    'myob_list_sale_quotes',
    'List all sale quotes',
    {
      ...paginationSchema,
      quoteType: z.enum(['Item', 'Service', 'Professional', 'TimeBilling', 'Miscellaneous']).optional(),
    },
    async (params) => {
      try {
        const result = await client.listSaleQuotes(
          { top: params.top, skip: params.skip, filter: params.filter, orderBy: params.orderBy },
          params.quoteType
        );
        return formatResponse(result, (params.format || 'json') as ResponseFormat, 'saleQuotes');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_get_sale_quote',
    'Get a specific sale quote by UID',
    {
      uid: z.string(),
      quoteType: z.enum(['Item', 'Service', 'Professional', 'TimeBilling', 'Miscellaneous']).optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async ({ uid, quoteType, format = 'json' }) => {
      try {
        const quote = await client.getSaleQuote(uid, quoteType);
        return formatResponse(quote, format as ResponseFormat, 'saleQuote');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Customer Payments
  server.tool('myob_list_customer_payments', 'List all customer payments', paginationSchema, async (params) => {
    try {
      const result = await client.listCustomerPayments({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'customerPayments');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_customer_payment',
    'Get a specific customer payment by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const payment = await client.getCustomerPayment(uid);
        return formatResponse(payment, format as ResponseFormat, 'customerPayment');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_customer_payment',
    'Create a new customer payment',
    {
      customerUid: z.string().describe('Customer UID'),
      accountUid: z.string().describe('Bank account UID'),
      date: z.string().describe('Payment date (YYYY-MM-DD)'),
      amountReceived: z.number().describe('Amount received'),
      invoices: z.string().optional().describe('JSON array of invoices to apply payment to'),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const invoices = params.invoices ? JSON.parse(params.invoices) : undefined;
        const payment = await client.createCustomerPayment({
          customer: { uid: params.customerUid },
          account: { uid: params.accountUid },
          date: params.date,
          amountReceived: params.amountReceived,
          invoices,
        });
        return formatResponse(payment, (params.format || 'json') as ResponseFormat, 'customerPayment');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_customer_payment', 'Delete a customer payment', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteCustomerPayment(uid);
      return { content: [{ type: 'text' as const, text: `Customer payment ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });
}

// =============================================================================
// Purchase Tools (Bills, Orders, Payments)
// =============================================================================

function registerPurchaseTools(server: McpServer, client: MyobClient): void {
  // Purchase Bills
  server.tool(
    'myob_list_purchase_bills',
    'List all purchase bills',
    {
      ...paginationSchema,
      billType: z.enum(['Item', 'Service', 'Professional', 'Miscellaneous']).optional(),
    },
    async (params) => {
      try {
        const result = await client.listPurchaseBills(
          { top: params.top, skip: params.skip, filter: params.filter, orderBy: params.orderBy },
          params.billType
        );
        return formatResponse(result, (params.format || 'json') as ResponseFormat, 'purchaseBills');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_get_purchase_bill',
    'Get a specific purchase bill by UID',
    {
      uid: z.string(),
      billType: z.enum(['Item', 'Service', 'Professional', 'Miscellaneous']).optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async ({ uid, billType, format = 'json' }) => {
      try {
        const bill = await client.getPurchaseBill(uid, billType);
        return formatResponse(bill, format as ResponseFormat, 'purchaseBill');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_purchase_bill',
    'Create a new purchase bill',
    {
      billType: z.enum(['Item', 'Service']).describe('Bill type'),
      supplierUid: z.string().describe('Supplier UID'),
      date: z.string().describe('Bill date (YYYY-MM-DD)'),
      supplierInvoiceNumber: z.string().optional().describe('Supplier invoice number'),
      lines: z.string().describe('JSON string of bill lines'),
      isTaxInclusive: z.boolean().optional().default(true),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const lines = JSON.parse(params.lines);
        const bill = await client.createPurchaseBill(
          {
            supplier: { uid: params.supplierUid },
            date: params.date,
            supplierInvoiceNumber: params.supplierInvoiceNumber,
            isTaxInclusive: params.isTaxInclusive,
            lines,
          },
          params.billType
        );
        return formatResponse(bill, (params.format || 'json') as ResponseFormat, 'purchaseBill');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_delete_purchase_bill',
    'Delete a purchase bill',
    {
      uid: z.string(),
      billType: z.enum(['Item', 'Service', 'Professional', 'Miscellaneous']).optional(),
    },
    async ({ uid, billType }) => {
      try {
        await client.deletePurchaseBill(uid, billType);
        return { content: [{ type: 'text' as const, text: `Purchase bill ${uid} deleted successfully` }] };
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Purchase Orders
  server.tool(
    'myob_list_purchase_orders',
    'List all purchase orders',
    {
      ...paginationSchema,
      orderType: z.enum(['Item', 'Service', 'Professional', 'Miscellaneous']).optional(),
    },
    async (params) => {
      try {
        const result = await client.listPurchaseOrders(
          { top: params.top, skip: params.skip, filter: params.filter, orderBy: params.orderBy },
          params.orderType
        );
        return formatResponse(result, (params.format || 'json') as ResponseFormat, 'purchaseOrders');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_get_purchase_order',
    'Get a specific purchase order by UID',
    {
      uid: z.string(),
      orderType: z.enum(['Item', 'Service', 'Professional', 'Miscellaneous']).optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async ({ uid, orderType, format = 'json' }) => {
      try {
        const order = await client.getPurchaseOrder(uid, orderType);
        return formatResponse(order, format as ResponseFormat, 'purchaseOrder');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Supplier Payments
  server.tool('myob_list_supplier_payments', 'List all supplier payments', paginationSchema, async (params) => {
    try {
      const result = await client.listSupplierPayments({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'supplierPayments');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_supplier_payment',
    'Get a specific supplier payment by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const payment = await client.getSupplierPayment(uid);
        return formatResponse(payment, format as ResponseFormat, 'supplierPayment');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_supplier_payment',
    'Create a new supplier payment',
    {
      supplierUid: z.string().describe('Supplier UID'),
      accountUid: z.string().describe('Bank account UID'),
      date: z.string().describe('Payment date (YYYY-MM-DD)'),
      amountPaid: z.number().describe('Amount paid'),
      bills: z.string().optional().describe('JSON array of bills to apply payment to'),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const bills = params.bills ? JSON.parse(params.bills) : undefined;
        const payment = await client.createSupplierPayment({
          supplier: { uid: params.supplierUid },
          account: { uid: params.accountUid },
          date: params.date,
          amountPaid: params.amountPaid,
          bills,
        });
        return formatResponse(payment, (params.format || 'json') as ResponseFormat, 'supplierPayment');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_supplier_payment', 'Delete a supplier payment', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteSupplierPayment(uid);
      return { content: [{ type: 'text' as const, text: `Supplier payment ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });
}

// =============================================================================
// Inventory Tools (Items, Adjustments, Locations)
// =============================================================================

function registerInventoryTools(server: McpServer, client: MyobClient): void {
  // Items
  server.tool('myob_list_inventory_items', 'List all inventory items', paginationSchema, async (params) => {
    try {
      const result = await client.listInventoryItems({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'inventoryItems');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_inventory_item',
    'Get a specific inventory item by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const item = await client.getInventoryItem(uid);
        return formatResponse(item, format as ResponseFormat, 'inventoryItem');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_inventory_item',
    'Create a new inventory item',
    {
      name: z.string().describe('Item name'),
      number: z.string().optional().describe('Item number'),
      description: z.string().optional(),
      isSold: z.boolean().optional().default(true),
      isBought: z.boolean().optional().default(true),
      isInventoried: z.boolean().optional().default(true),
      isActive: z.boolean().optional().default(true),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const item = await client.createInventoryItem({
          name: params.name,
          number: params.number,
          description: params.description,
          isSold: params.isSold,
          isBought: params.isBought,
          isInventoried: params.isInventoried,
          isActive: params.isActive,
        });
        return formatResponse(item, (params.format || 'json') as ResponseFormat, 'inventoryItem');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_update_inventory_item',
    'Update an existing inventory item',
    {
      uid: z.string(),
      name: z.string().optional(),
      description: z.string().optional(),
      isActive: z.boolean().optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const item = await client.updateInventoryItem(params.uid, {
          name: params.name,
          description: params.description,
          isActive: params.isActive,
        });
        return formatResponse(item, (params.format || 'json') as ResponseFormat, 'inventoryItem');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_inventory_item', 'Delete an inventory item', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteInventoryItem(uid);
      return { content: [{ type: 'text' as const, text: `Inventory item ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });

  // Adjustments
  server.tool('myob_list_inventory_adjustments', 'List all inventory adjustments', paginationSchema, async (params) => {
    try {
      const result = await client.listInventoryAdjustments({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'inventoryAdjustments');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_inventory_adjustment',
    'Get a specific inventory adjustment by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const adjustment = await client.getInventoryAdjustment(uid);
        return formatResponse(adjustment, format as ResponseFormat, 'inventoryAdjustment');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_inventory_adjustment',
    'Create a new inventory adjustment',
    {
      date: z.string().describe('Adjustment date (YYYY-MM-DD)'),
      memo: z.string().optional(),
      lines: z.string().describe('JSON string of adjustment lines with item, quantity, account'),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const lines = JSON.parse(params.lines);
        const adjustment = await client.createInventoryAdjustment({
          date: params.date,
          memo: params.memo,
          lines,
        });
        return formatResponse(adjustment, (params.format || 'json') as ResponseFormat, 'inventoryAdjustment');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Locations
  server.tool('myob_list_inventory_locations', 'List all inventory locations', paginationSchema, async (params) => {
    try {
      const result = await client.listInventoryLocations({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'inventoryLocations');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_inventory_location',
    'Get a specific inventory location by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const location = await client.getInventoryLocation(uid);
        return formatResponse(location, format as ResponseFormat, 'inventoryLocation');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Price Matrix
  server.tool('myob_list_item_price_matrix', 'List item price matrix entries', paginationSchema, async (params) => {
    try {
      const result = await client.listItemPriceMatrix({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'itemPriceMatrix');
    } catch (error) {
      return formatError(error);
    }
  });
}

// =============================================================================
// Banking Tools (Accounts, Spend/Receive/Transfer Money)
// =============================================================================

function registerBankingTools(server: McpServer, client: MyobClient): void {
  // Bank Accounts
  server.tool('myob_list_bank_accounts', 'List all bank accounts', paginationSchema, async (params) => {
    try {
      const result = await client.listBankAccounts({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'bankAccounts');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_bank_account',
    'Get a specific bank account by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const account = await client.getBankAccount(uid);
        return formatResponse(account, format as ResponseFormat, 'bankAccount');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Spend Money
  server.tool('myob_list_spend_money', 'List all spend money transactions', paginationSchema, async (params) => {
    try {
      const result = await client.listSpendMoneyTxns({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'spendMoneyTransactions');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_spend_money',
    'Get a specific spend money transaction by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const txn = await client.getSpendMoneyTxn(uid);
        return formatResponse(txn, format as ResponseFormat, 'spendMoneyTransaction');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_spend_money',
    'Create a new spend money transaction',
    {
      accountUid: z.string().describe('Bank account UID to pay from'),
      date: z.string().describe('Transaction date (YYYY-MM-DD)'),
      payee: z.string().optional().describe('Payee name'),
      amount: z.number().describe('Total amount'),
      lines: z.string().describe('JSON string of allocation lines'),
      isTaxInclusive: z.boolean().optional().default(true),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const lines = JSON.parse(params.lines);
        const txn = await client.createSpendMoneyTxn({
          account: { uid: params.accountUid },
          date: params.date,
          payee: params.payee,
          amount: params.amount,
          isTaxInclusive: params.isTaxInclusive,
          lines,
        });
        return formatResponse(txn, (params.format || 'json') as ResponseFormat, 'spendMoneyTransaction');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_spend_money', 'Delete a spend money transaction', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteSpendMoneyTxn(uid);
      return { content: [{ type: 'text' as const, text: `Spend money transaction ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });

  // Receive Money
  server.tool('myob_list_receive_money', 'List all receive money transactions', paginationSchema, async (params) => {
    try {
      const result = await client.listReceiveMoneyTxns({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'receiveMoneyTransactions');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_receive_money',
    'Get a specific receive money transaction by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const txn = await client.getReceiveMoneyTxn(uid);
        return formatResponse(txn, format as ResponseFormat, 'receiveMoneyTransaction');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_receive_money',
    'Create a new receive money transaction',
    {
      accountUid: z.string().describe('Bank account UID to deposit to'),
      date: z.string().describe('Transaction date (YYYY-MM-DD)'),
      payer: z.string().optional().describe('Payer name'),
      amount: z.number().describe('Total amount'),
      lines: z.string().describe('JSON string of allocation lines'),
      isTaxInclusive: z.boolean().optional().default(true),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const lines = JSON.parse(params.lines);
        const txn = await client.createReceiveMoneyTxn({
          account: { uid: params.accountUid },
          date: params.date,
          payer: params.payer,
          amount: params.amount,
          isTaxInclusive: params.isTaxInclusive,
          lines,
        });
        return formatResponse(txn, (params.format || 'json') as ResponseFormat, 'receiveMoneyTransaction');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_receive_money', 'Delete a receive money transaction', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteReceiveMoneyTxn(uid);
      return { content: [{ type: 'text' as const, text: `Receive money transaction ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });

  // Transfer Money
  server.tool('myob_list_transfer_money', 'List all transfer money transactions', paginationSchema, async (params) => {
    try {
      const result = await client.listTransferMoneyTxns({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'transferMoneyTransactions');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_transfer_money',
    'Get a specific transfer money transaction by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const txn = await client.getTransferMoneyTxn(uid);
        return formatResponse(txn, format as ResponseFormat, 'transferMoneyTransaction');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_transfer_money',
    'Create a new transfer money transaction',
    {
      fromAccountUid: z.string().describe('Source bank account UID'),
      toAccountUid: z.string().describe('Destination bank account UID'),
      date: z.string().describe('Transaction date (YYYY-MM-DD)'),
      amount: z.number().describe('Transfer amount'),
      memo: z.string().optional(),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const txn = await client.createTransferMoneyTxn({
          fromAccount: { uid: params.fromAccountUid },
          toAccount: { uid: params.toAccountUid },
          date: params.date,
          amount: params.amount,
          memo: params.memo,
        });
        return formatResponse(txn, (params.format || 'json') as ResponseFormat, 'transferMoneyTransaction');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_transfer_money', 'Delete a transfer money transaction', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteTransferMoneyTxn(uid);
      return { content: [{ type: 'text' as const, text: `Transfer money transaction ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });
}

// =============================================================================
// Payroll Tools
// =============================================================================

function registerPayrollTools(server: McpServer, client: MyobClient): void {
  // Payroll Categories
  server.tool('myob_list_payroll_categories', 'List all payroll categories', paginationSchema, async (params) => {
    try {
      const result = await client.listPayrollCategories({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'payrollCategories');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool('myob_list_payroll_wage_categories', 'List all payroll wage categories', paginationSchema, async (params) => {
    try {
      const result = await client.listPayrollWageCategories({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'payrollWageCategories');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_list_payroll_entitlement_categories',
    'List all payroll entitlement categories',
    paginationSchema,
    async (params) => {
      try {
        const result = await client.listPayrollEntitlementCategories({
          top: params.top,
          skip: params.skip,
          filter: params.filter,
          orderBy: params.orderBy,
        });
        return formatResponse(result, (params.format || 'json') as ResponseFormat, 'payrollEntitlementCategories');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_list_payroll_deduction_categories',
    'List all payroll deduction categories',
    paginationSchema,
    async (params) => {
      try {
        const result = await client.listPayrollDeductionCategories({
          top: params.top,
          skip: params.skip,
          filter: params.filter,
          orderBy: params.orderBy,
        });
        return formatResponse(result, (params.format || 'json') as ResponseFormat, 'payrollDeductionCategories');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_list_payroll_superannuation_categories',
    'List all payroll superannuation categories',
    paginationSchema,
    async (params) => {
      try {
        const result = await client.listPayrollSuperannuationCategories({
          top: params.top,
          skip: params.skip,
          filter: params.filter,
          orderBy: params.orderBy,
        });
        return formatResponse(result, (params.format || 'json') as ResponseFormat, 'payrollSuperannuationCategories');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Superannuation Funds
  server.tool('myob_list_superannuation_funds', 'List all superannuation funds', paginationSchema, async (params) => {
    try {
      const result = await client.listSuperannuationFunds({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'superannuationFunds');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_superannuation_fund',
    'Get a specific superannuation fund by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const fund = await client.getSuperannuationFund(uid);
        return formatResponse(fund, format as ResponseFormat, 'superannuationFund');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Employment Classifications
  server.tool(
    'myob_list_employment_classifications',
    'List all employment classifications',
    paginationSchema,
    async (params) => {
      try {
        const result = await client.listEmploymentClassifications({
          top: params.top,
          skip: params.skip,
          filter: params.filter,
          orderBy: params.orderBy,
        });
        return formatResponse(result, (params.format || 'json') as ResponseFormat, 'employmentClassifications');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_get_employment_classification',
    'Get a specific employment classification by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const classification = await client.getEmploymentClassification(uid);
        return formatResponse(classification, format as ResponseFormat, 'employmentClassification');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  // Timesheets
  server.tool('myob_list_timesheets', 'List all timesheets', paginationSchema, async (params) => {
    try {
      const result = await client.listTimesheets({
        top: params.top,
        skip: params.skip,
        filter: params.filter,
        orderBy: params.orderBy,
      });
      return formatResponse(result, (params.format || 'json') as ResponseFormat, 'timesheets');
    } catch (error) {
      return formatError(error);
    }
  });

  server.tool(
    'myob_get_timesheet',
    'Get a specific timesheet by UID',
    { uid: z.string(), format: z.enum(['json', 'markdown']).optional() },
    async ({ uid, format = 'json' }) => {
      try {
        const timesheet = await client.getTimesheet(uid);
        return formatResponse(timesheet, format as ResponseFormat, 'timesheet');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool(
    'myob_create_timesheet',
    'Create a new timesheet',
    {
      employeeUid: z.string().describe('Employee UID'),
      startDate: z.string().describe('Start date (YYYY-MM-DD)'),
      endDate: z.string().describe('End date (YYYY-MM-DD)'),
      lines: z.string().describe('JSON string of timesheet lines'),
      format: z.enum(['json', 'markdown']).optional(),
    },
    async (params) => {
      try {
        const lines = JSON.parse(params.lines);
        const timesheet = await client.createTimesheet({
          employee: { uid: params.employeeUid },
          startDate: params.startDate,
          endDate: params.endDate,
          lines,
        });
        return formatResponse(timesheet, (params.format || 'json') as ResponseFormat, 'timesheet');
      } catch (error) {
        return formatError(error);
      }
    }
  );

  server.tool('myob_delete_timesheet', 'Delete a timesheet', { uid: z.string() }, async ({ uid }) => {
    try {
      await client.deleteTimesheet(uid);
      return { content: [{ type: 'text' as const, text: `Timesheet ${uid} deleted successfully` }] };
    } catch (error) {
      return formatError(error);
    }
  });
}
