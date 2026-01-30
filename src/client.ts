/**
 * MYOB AccountRight API Client
 *
 * This file handles all HTTP communication with the MYOB AccountRight API.
 * Reference: https://developer.myob.com/api/myob-business-api/v2/
 *
 * MULTI-TENANT: This client receives credentials per-request via TenantCredentials,
 * allowing a single server to serve multiple tenants with different credentials.
 */

import type {
  Account,
  BankAccount,
  Category,
  CompanyFile,
  CompanyInfo,
  Customer,
  CustomerPayment,
  Employee,
  EmploymentClassification,
  GeneralJournal,
  InventoryAdjustment,
  InventoryItem,
  InventoryLocation,
  ItemPriceMatrix,
  Job,
  JournalTransaction,
  MyobApiResponse,
  MyobErrorResponse,
  PaginatedResponse,
  PaginationParams,
  PayrollCategory,
  PersonalContact,
  PurchaseBill,
  PurchaseOrder,
  ReceiveMoneyTxn,
  SaleInvoice,
  SaleOrder,
  SaleQuote,
  SpendMoneyTxn,
  Supplier,
  SupplierPayment,
  SuperannuationFund,
  TaxCode,
  Timesheet,
  TransferMoneyTxn,
} from './types/entities.js';
import type { TenantCredentials } from './types/env.js';
import { ApiError, AuthenticationError, RateLimitError } from './utils/errors.js';

// =============================================================================
// Configuration
// =============================================================================

const API_BASE_URL = 'https://api.myob.com/accountright';

// =============================================================================
// MYOB Client Interface
// =============================================================================

export interface MyobClient {
  // Connection
  testConnection(): Promise<{ connected: boolean; message: string }>;

  // Company Files
  listCompanyFiles(): Promise<CompanyFile[]>;
  getCompanyInfo(): Promise<CompanyInfo>;

  // Contacts - Customers
  listCustomers(params?: PaginationParams): Promise<PaginatedResponse<Customer>>;
  getCustomer(uid: string): Promise<Customer>;
  createCustomer(customer: Partial<Customer>): Promise<Customer>;
  updateCustomer(uid: string, customer: Partial<Customer>): Promise<Customer>;
  deleteCustomer(uid: string): Promise<void>;

  // Contacts - Suppliers
  listSuppliers(params?: PaginationParams): Promise<PaginatedResponse<Supplier>>;
  getSupplier(uid: string): Promise<Supplier>;
  createSupplier(supplier: Partial<Supplier>): Promise<Supplier>;
  updateSupplier(uid: string, supplier: Partial<Supplier>): Promise<Supplier>;
  deleteSupplier(uid: string): Promise<void>;

  // Contacts - Employees
  listEmployees(params?: PaginationParams): Promise<PaginatedResponse<Employee>>;
  getEmployee(uid: string): Promise<Employee>;
  createEmployee(employee: Partial<Employee>): Promise<Employee>;
  updateEmployee(uid: string, employee: Partial<Employee>): Promise<Employee>;
  deleteEmployee(uid: string): Promise<void>;

  // Contacts - Personal
  listPersonalContacts(params?: PaginationParams): Promise<PaginatedResponse<PersonalContact>>;
  getPersonalContact(uid: string): Promise<PersonalContact>;

  // General Ledger - Accounts
  listAccounts(params?: PaginationParams): Promise<PaginatedResponse<Account>>;
  getAccount(uid: string): Promise<Account>;
  createAccount(account: Partial<Account>): Promise<Account>;
  updateAccount(uid: string, account: Partial<Account>): Promise<Account>;
  deleteAccount(uid: string): Promise<void>;

  // General Ledger - Tax Codes
  listTaxCodes(params?: PaginationParams): Promise<PaginatedResponse<TaxCode>>;
  getTaxCode(uid: string): Promise<TaxCode>;

  // General Ledger - Jobs
  listJobs(params?: PaginationParams): Promise<PaginatedResponse<Job>>;
  getJob(uid: string): Promise<Job>;
  createJob(job: Partial<Job>): Promise<Job>;
  updateJob(uid: string, job: Partial<Job>): Promise<Job>;
  deleteJob(uid: string): Promise<void>;

  // General Ledger - Categories
  listCategories(params?: PaginationParams): Promise<PaginatedResponse<Category>>;
  getCategory(uid: string): Promise<Category>;

  // General Ledger - General Journal
  listGeneralJournals(params?: PaginationParams): Promise<PaginatedResponse<GeneralJournal>>;
  getGeneralJournal(uid: string): Promise<GeneralJournal>;
  createGeneralJournal(journal: Partial<GeneralJournal>): Promise<GeneralJournal>;
  updateGeneralJournal(uid: string, journal: Partial<GeneralJournal>): Promise<GeneralJournal>;
  deleteGeneralJournal(uid: string): Promise<void>;

  // General Ledger - Journal Transactions
  listJournalTransactions(params?: PaginationParams): Promise<PaginatedResponse<JournalTransaction>>;

  // Sale - Invoices
  listSaleInvoices(params?: PaginationParams, invoiceType?: string): Promise<PaginatedResponse<SaleInvoice>>;
  getSaleInvoice(uid: string, invoiceType?: string): Promise<SaleInvoice>;
  createSaleInvoice(invoice: Partial<SaleInvoice>, invoiceType: string): Promise<SaleInvoice>;
  updateSaleInvoice(uid: string, invoice: Partial<SaleInvoice>, invoiceType: string): Promise<SaleInvoice>;
  deleteSaleInvoice(uid: string, invoiceType?: string): Promise<void>;

  // Sale - Orders
  listSaleOrders(params?: PaginationParams, orderType?: string): Promise<PaginatedResponse<SaleOrder>>;
  getSaleOrder(uid: string, orderType?: string): Promise<SaleOrder>;
  createSaleOrder(order: Partial<SaleOrder>, orderType: string): Promise<SaleOrder>;
  updateSaleOrder(uid: string, order: Partial<SaleOrder>, orderType: string): Promise<SaleOrder>;
  deleteSaleOrder(uid: string, orderType?: string): Promise<void>;

  // Sale - Quotes
  listSaleQuotes(params?: PaginationParams, quoteType?: string): Promise<PaginatedResponse<SaleQuote>>;
  getSaleQuote(uid: string, quoteType?: string): Promise<SaleQuote>;
  createSaleQuote(quote: Partial<SaleQuote>, quoteType: string): Promise<SaleQuote>;
  updateSaleQuote(uid: string, quote: Partial<SaleQuote>, quoteType: string): Promise<SaleQuote>;
  deleteSaleQuote(uid: string, quoteType?: string): Promise<void>;

  // Sale - Customer Payments
  listCustomerPayments(params?: PaginationParams): Promise<PaginatedResponse<CustomerPayment>>;
  getCustomerPayment(uid: string): Promise<CustomerPayment>;
  createCustomerPayment(payment: Partial<CustomerPayment>): Promise<CustomerPayment>;
  deleteCustomerPayment(uid: string): Promise<void>;

  // Purchase - Bills
  listPurchaseBills(params?: PaginationParams, billType?: string): Promise<PaginatedResponse<PurchaseBill>>;
  getPurchaseBill(uid: string, billType?: string): Promise<PurchaseBill>;
  createPurchaseBill(bill: Partial<PurchaseBill>, billType: string): Promise<PurchaseBill>;
  updatePurchaseBill(uid: string, bill: Partial<PurchaseBill>, billType: string): Promise<PurchaseBill>;
  deletePurchaseBill(uid: string, billType?: string): Promise<void>;

  // Purchase - Orders
  listPurchaseOrders(params?: PaginationParams, orderType?: string): Promise<PaginatedResponse<PurchaseOrder>>;
  getPurchaseOrder(uid: string, orderType?: string): Promise<PurchaseOrder>;
  createPurchaseOrder(order: Partial<PurchaseOrder>, orderType: string): Promise<PurchaseOrder>;
  updatePurchaseOrder(uid: string, order: Partial<PurchaseOrder>, orderType: string): Promise<PurchaseOrder>;
  deletePurchaseOrder(uid: string, orderType?: string): Promise<void>;

  // Purchase - Supplier Payments
  listSupplierPayments(params?: PaginationParams): Promise<PaginatedResponse<SupplierPayment>>;
  getSupplierPayment(uid: string): Promise<SupplierPayment>;
  createSupplierPayment(payment: Partial<SupplierPayment>): Promise<SupplierPayment>;
  deleteSupplierPayment(uid: string): Promise<void>;

  // Inventory - Items
  listInventoryItems(params?: PaginationParams): Promise<PaginatedResponse<InventoryItem>>;
  getInventoryItem(uid: string): Promise<InventoryItem>;
  createInventoryItem(item: Partial<InventoryItem>): Promise<InventoryItem>;
  updateInventoryItem(uid: string, item: Partial<InventoryItem>): Promise<InventoryItem>;
  deleteInventoryItem(uid: string): Promise<void>;

  // Inventory - Adjustments
  listInventoryAdjustments(params?: PaginationParams): Promise<PaginatedResponse<InventoryAdjustment>>;
  getInventoryAdjustment(uid: string): Promise<InventoryAdjustment>;
  createInventoryAdjustment(adjustment: Partial<InventoryAdjustment>): Promise<InventoryAdjustment>;

  // Inventory - Locations
  listInventoryLocations(params?: PaginationParams): Promise<PaginatedResponse<InventoryLocation>>;
  getInventoryLocation(uid: string): Promise<InventoryLocation>;

  // Inventory - Price Matrix
  listItemPriceMatrix(params?: PaginationParams): Promise<PaginatedResponse<ItemPriceMatrix>>;

  // Banking - Bank Accounts
  listBankAccounts(params?: PaginationParams): Promise<PaginatedResponse<BankAccount>>;
  getBankAccount(uid: string): Promise<BankAccount>;

  // Banking - Spend Money
  listSpendMoneyTxns(params?: PaginationParams): Promise<PaginatedResponse<SpendMoneyTxn>>;
  getSpendMoneyTxn(uid: string): Promise<SpendMoneyTxn>;
  createSpendMoneyTxn(txn: Partial<SpendMoneyTxn>): Promise<SpendMoneyTxn>;
  updateSpendMoneyTxn(uid: string, txn: Partial<SpendMoneyTxn>): Promise<SpendMoneyTxn>;
  deleteSpendMoneyTxn(uid: string): Promise<void>;

  // Banking - Receive Money
  listReceiveMoneyTxns(params?: PaginationParams): Promise<PaginatedResponse<ReceiveMoneyTxn>>;
  getReceiveMoneyTxn(uid: string): Promise<ReceiveMoneyTxn>;
  createReceiveMoneyTxn(txn: Partial<ReceiveMoneyTxn>): Promise<ReceiveMoneyTxn>;
  updateReceiveMoneyTxn(uid: string, txn: Partial<ReceiveMoneyTxn>): Promise<ReceiveMoneyTxn>;
  deleteReceiveMoneyTxn(uid: string): Promise<void>;

  // Banking - Transfer Money
  listTransferMoneyTxns(params?: PaginationParams): Promise<PaginatedResponse<TransferMoneyTxn>>;
  getTransferMoneyTxn(uid: string): Promise<TransferMoneyTxn>;
  createTransferMoneyTxn(txn: Partial<TransferMoneyTxn>): Promise<TransferMoneyTxn>;
  updateTransferMoneyTxn(uid: string, txn: Partial<TransferMoneyTxn>): Promise<TransferMoneyTxn>;
  deleteTransferMoneyTxn(uid: string): Promise<void>;

  // Payroll - Categories
  listPayrollCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>>;
  listPayrollWageCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>>;
  listPayrollEntitlementCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>>;
  listPayrollDeductionCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>>;
  listPayrollExpenseCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>>;
  listPayrollSuperannuationCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>>;
  listPayrollTaxCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>>;

  // Payroll - Superannuation Funds
  listSuperannuationFunds(params?: PaginationParams): Promise<PaginatedResponse<SuperannuationFund>>;
  getSuperannuationFund(uid: string): Promise<SuperannuationFund>;

  // Payroll - Employment Classifications
  listEmploymentClassifications(params?: PaginationParams): Promise<PaginatedResponse<EmploymentClassification>>;
  getEmploymentClassification(uid: string): Promise<EmploymentClassification>;

  // Payroll - Timesheets
  listTimesheets(params?: PaginationParams): Promise<PaginatedResponse<Timesheet>>;
  getTimesheet(uid: string): Promise<Timesheet>;
  createTimesheet(timesheet: Partial<Timesheet>): Promise<Timesheet>;
  updateTimesheet(uid: string, timesheet: Partial<Timesheet>): Promise<Timesheet>;
  deleteTimesheet(uid: string): Promise<void>;
}

// =============================================================================
// MYOB Client Implementation
// =============================================================================

class MyobClientImpl implements MyobClient {
  private credentials: TenantCredentials;

  constructor(credentials: TenantCredentials) {
    this.credentials = credentials;
  }

  // ===========================================================================
  // HTTP Request Helpers
  // ===========================================================================

  private getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${this.credentials.accessToken}`,
      'x-myobapi-key': this.credentials.apiKey,
      'x-myobapi-version': 'v2',
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    // Add company file token if credentials are provided
    if (this.credentials.companyFileUsername && this.credentials.companyFilePassword) {
      headers['x-myobapi-cftoken'] = btoa(
        `${this.credentials.companyFileUsername}:${this.credentials.companyFilePassword}`
      );
    }

    return headers;
  }

  private getCompanyFileUrl(): string {
    if (!this.credentials.companyFileId) {
      throw new ApiError('Company file ID is required for this operation', 400);
    }
    return `${API_BASE_URL}/${this.credentials.companyFileId}`;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.getCompanyFileUrl()}${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.getAuthHeaders(),
        ...(options.headers || {}),
      },
    });

    // Handle rate limiting
    if (response.status === 429) {
      const retryAfter = response.headers.get('Retry-After');
      throw new RateLimitError('Rate limit exceeded', retryAfter ? Number.parseInt(retryAfter, 10) : 60);
    }

    // Handle authentication errors
    if (response.status === 401 || response.status === 403) {
      throw new AuthenticationError('Authentication failed. Check your API credentials and company file access.');
    }

    // Handle other errors
    if (!response.ok) {
      const errorBody = await response.text();
      let message = `MYOB API error: ${response.status}`;
      try {
        const errorJson = JSON.parse(errorBody) as MyobErrorResponse;
        if (errorJson.Errors && errorJson.Errors.length > 0) {
          message = errorJson.Errors.map((e) => e.Message).join('; ');
        }
      } catch {
        // Use default message
      }
      throw new ApiError(message, response.status);
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return undefined as T;
    }

    return response.json() as Promise<T>;
  }

  private async requestWithoutCompanyFile<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${this.credentials.accessToken}`,
        'x-myobapi-key': this.credentials.apiKey,
        'x-myobapi-version': 'v2',
        Accept: 'application/json',
        ...(options.headers || {}),
      },
    });

    if (response.status === 429) {
      throw new RateLimitError('Rate limit exceeded', 60);
    }

    if (response.status === 401 || response.status === 403) {
      throw new AuthenticationError('Authentication failed. Check your API credentials.');
    }

    if (!response.ok) {
      const errorBody = await response.text();
      throw new ApiError(`MYOB API error: ${response.status} - ${errorBody}`, response.status);
    }

    return response.json() as Promise<T>;
  }

  private buildQueryParams(params?: PaginationParams): string {
    if (!params) return '';

    const queryParams = new URLSearchParams();
    if (params.filter) queryParams.set('$filter', params.filter);
    if (params.top) queryParams.set('$top', String(params.top));
    if (params.skip) queryParams.set('$skip', String(params.skip));
    if (params.orderBy) queryParams.set('$orderby', params.orderBy);

    const query = queryParams.toString();
    return query ? `?${query}` : '';
  }

  private mapResponse<T>(data: MyobApiResponse<T>): PaginatedResponse<T> {
    return {
      items: data.Items || [],
      count: data.Items?.length || 0,
      nextPageLink: data.NextPageLink,
    };
  }

  // ===========================================================================
  // Connection
  // ===========================================================================

  async testConnection(): Promise<{ connected: boolean; message: string }> {
    try {
      if (this.credentials.companyFileId) {
        const data = await this.request<{ CompanyName: string }>('/Info');
        return { connected: true, message: `Connected to ${data.CompanyName}` };
      }
      // Without company file, just list company files
      const files = await this.listCompanyFiles();
      return { connected: true, message: `Connected. Found ${files.length} company file(s).` };
    } catch (error) {
      return {
        connected: false,
        message: error instanceof Error ? error.message : 'Connection failed',
      };
    }
  }

  // ===========================================================================
  // Company Files
  // ===========================================================================

  async listCompanyFiles(): Promise<CompanyFile[]> {
    interface RawCompanyFile {
      Id: string;
      Name: string;
      LibraryPath: string;
      ProductVersion: string;
      ProductLevel?: { Code: number; Name: string };
      SerialNumber?: string;
      Country?: string;
    }

    const data = await this.requestWithoutCompanyFile<RawCompanyFile[]>('/');

    return data.map((cf) => ({
      id: cf.Id,
      name: cf.Name,
      libraryPath: cf.LibraryPath,
      productVersion: cf.ProductVersion,
      productLevel: cf.ProductLevel ? { code: cf.ProductLevel.Code, name: cf.ProductLevel.Name } : undefined,
      serialNumber: cf.SerialNumber,
      country: cf.Country,
    }));
  }

  async getCompanyInfo(): Promise<CompanyInfo> {
    interface RawCompanyInfo {
      CompanyName: string;
      SerialNumber?: string;
      Address?: { Street?: string; City?: string; State?: string; PostCode?: string; Country?: string };
      PhoneNumbers?: Array<{ PhoneNumber?: string; Country?: string }>;
      Email?: string;
      Website?: string;
      ABN?: string;
      FinancialYear?: number;
      LastMonthOfFinancialYear?: number;
      ConversionDate?: string;
      ConversionMonth?: number;
    }

    const data = await this.request<RawCompanyInfo>('/Company');

    return {
      companyName: data.CompanyName,
      serialNumber: data.SerialNumber,
      address: data.Address
        ? {
            street: data.Address.Street,
            city: data.Address.City,
            state: data.Address.State,
            postCode: data.Address.PostCode,
            country: data.Address.Country,
          }
        : undefined,
      phoneNumbers: data.PhoneNumbers?.map((p) => ({ phoneNumber: p.PhoneNumber, country: p.Country })),
      email: data.Email,
      website: data.Website,
      abn: data.ABN,
      financialYear: data.FinancialYear,
      lastMonthOfFinancialYear: data.LastMonthOfFinancialYear,
      conversionDate: data.ConversionDate,
      conversionMonth: data.ConversionMonth,
    };
  }

  // ===========================================================================
  // Contacts - Customers
  // ===========================================================================

  async listCustomers(params?: PaginationParams): Promise<PaginatedResponse<Customer>> {
    const data = await this.request<MyobApiResponse<Customer>>(`/Contact/Customer${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getCustomer(uid: string): Promise<Customer> {
    return this.request<Customer>(`/Contact/Customer/${uid}`);
  }

  async createCustomer(customer: Partial<Customer>): Promise<Customer> {
    return this.request<Customer>('/Contact/Customer', {
      method: 'POST',
      body: JSON.stringify(customer),
    });
  }

  async updateCustomer(uid: string, customer: Partial<Customer>): Promise<Customer> {
    return this.request<Customer>(`/Contact/Customer/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(customer),
    });
  }

  async deleteCustomer(uid: string): Promise<void> {
    await this.request<void>(`/Contact/Customer/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // Contacts - Suppliers
  // ===========================================================================

  async listSuppliers(params?: PaginationParams): Promise<PaginatedResponse<Supplier>> {
    const data = await this.request<MyobApiResponse<Supplier>>(`/Contact/Supplier${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getSupplier(uid: string): Promise<Supplier> {
    return this.request<Supplier>(`/Contact/Supplier/${uid}`);
  }

  async createSupplier(supplier: Partial<Supplier>): Promise<Supplier> {
    return this.request<Supplier>('/Contact/Supplier', {
      method: 'POST',
      body: JSON.stringify(supplier),
    });
  }

  async updateSupplier(uid: string, supplier: Partial<Supplier>): Promise<Supplier> {
    return this.request<Supplier>(`/Contact/Supplier/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(supplier),
    });
  }

  async deleteSupplier(uid: string): Promise<void> {
    await this.request<void>(`/Contact/Supplier/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // Contacts - Employees
  // ===========================================================================

  async listEmployees(params?: PaginationParams): Promise<PaginatedResponse<Employee>> {
    const data = await this.request<MyobApiResponse<Employee>>(`/Contact/Employee${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getEmployee(uid: string): Promise<Employee> {
    return this.request<Employee>(`/Contact/Employee/${uid}`);
  }

  async createEmployee(employee: Partial<Employee>): Promise<Employee> {
    return this.request<Employee>('/Contact/Employee', {
      method: 'POST',
      body: JSON.stringify(employee),
    });
  }

  async updateEmployee(uid: string, employee: Partial<Employee>): Promise<Employee> {
    return this.request<Employee>(`/Contact/Employee/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(employee),
    });
  }

  async deleteEmployee(uid: string): Promise<void> {
    await this.request<void>(`/Contact/Employee/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // Contacts - Personal
  // ===========================================================================

  async listPersonalContacts(params?: PaginationParams): Promise<PaginatedResponse<PersonalContact>> {
    const data = await this.request<MyobApiResponse<PersonalContact>>(
      `/Contact/Personal${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getPersonalContact(uid: string): Promise<PersonalContact> {
    return this.request<PersonalContact>(`/Contact/Personal/${uid}`);
  }

  // ===========================================================================
  // General Ledger - Accounts
  // ===========================================================================

  async listAccounts(params?: PaginationParams): Promise<PaginatedResponse<Account>> {
    const data = await this.request<MyobApiResponse<Account>>(`/GeneralLedger/Account${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getAccount(uid: string): Promise<Account> {
    return this.request<Account>(`/GeneralLedger/Account/${uid}`);
  }

  async createAccount(account: Partial<Account>): Promise<Account> {
    return this.request<Account>('/GeneralLedger/Account', {
      method: 'POST',
      body: JSON.stringify(account),
    });
  }

  async updateAccount(uid: string, account: Partial<Account>): Promise<Account> {
    return this.request<Account>(`/GeneralLedger/Account/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(account),
    });
  }

  async deleteAccount(uid: string): Promise<void> {
    await this.request<void>(`/GeneralLedger/Account/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // General Ledger - Tax Codes
  // ===========================================================================

  async listTaxCodes(params?: PaginationParams): Promise<PaginatedResponse<TaxCode>> {
    const data = await this.request<MyobApiResponse<TaxCode>>(`/GeneralLedger/TaxCode${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getTaxCode(uid: string): Promise<TaxCode> {
    return this.request<TaxCode>(`/GeneralLedger/TaxCode/${uid}`);
  }

  // ===========================================================================
  // General Ledger - Jobs
  // ===========================================================================

  async listJobs(params?: PaginationParams): Promise<PaginatedResponse<Job>> {
    const data = await this.request<MyobApiResponse<Job>>(`/GeneralLedger/Job${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getJob(uid: string): Promise<Job> {
    return this.request<Job>(`/GeneralLedger/Job/${uid}`);
  }

  async createJob(job: Partial<Job>): Promise<Job> {
    return this.request<Job>('/GeneralLedger/Job', {
      method: 'POST',
      body: JSON.stringify(job),
    });
  }

  async updateJob(uid: string, job: Partial<Job>): Promise<Job> {
    return this.request<Job>(`/GeneralLedger/Job/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(job),
    });
  }

  async deleteJob(uid: string): Promise<void> {
    await this.request<void>(`/GeneralLedger/Job/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // General Ledger - Categories
  // ===========================================================================

  async listCategories(params?: PaginationParams): Promise<PaginatedResponse<Category>> {
    const data = await this.request<MyobApiResponse<Category>>(
      `/GeneralLedger/Category${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getCategory(uid: string): Promise<Category> {
    return this.request<Category>(`/GeneralLedger/Category/${uid}`);
  }

  // ===========================================================================
  // General Ledger - General Journal
  // ===========================================================================

  async listGeneralJournals(params?: PaginationParams): Promise<PaginatedResponse<GeneralJournal>> {
    const data = await this.request<MyobApiResponse<GeneralJournal>>(
      `/GeneralLedger/GeneralJournal${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getGeneralJournal(uid: string): Promise<GeneralJournal> {
    return this.request<GeneralJournal>(`/GeneralLedger/GeneralJournal/${uid}`);
  }

  async createGeneralJournal(journal: Partial<GeneralJournal>): Promise<GeneralJournal> {
    return this.request<GeneralJournal>('/GeneralLedger/GeneralJournal', {
      method: 'POST',
      body: JSON.stringify(journal),
    });
  }

  async updateGeneralJournal(uid: string, journal: Partial<GeneralJournal>): Promise<GeneralJournal> {
    return this.request<GeneralJournal>(`/GeneralLedger/GeneralJournal/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(journal),
    });
  }

  async deleteGeneralJournal(uid: string): Promise<void> {
    await this.request<void>(`/GeneralLedger/GeneralJournal/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // General Ledger - Journal Transactions
  // ===========================================================================

  async listJournalTransactions(params?: PaginationParams): Promise<PaginatedResponse<JournalTransaction>> {
    const data = await this.request<MyobApiResponse<JournalTransaction>>(
      `/GeneralLedger/JournalTransaction${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  // ===========================================================================
  // Sale - Invoices
  // ===========================================================================

  async listSaleInvoices(params?: PaginationParams, invoiceType?: string): Promise<PaginatedResponse<SaleInvoice>> {
    const endpoint = invoiceType ? `/Sale/Invoice/${invoiceType}` : '/Sale/Invoice';
    const data = await this.request<MyobApiResponse<SaleInvoice>>(`${endpoint}${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getSaleInvoice(uid: string, invoiceType?: string): Promise<SaleInvoice> {
    const endpoint = invoiceType ? `/Sale/Invoice/${invoiceType}/${uid}` : `/Sale/Invoice/${uid}`;
    return this.request<SaleInvoice>(endpoint);
  }

  async createSaleInvoice(invoice: Partial<SaleInvoice>, invoiceType: string): Promise<SaleInvoice> {
    return this.request<SaleInvoice>(`/Sale/Invoice/${invoiceType}`, {
      method: 'POST',
      body: JSON.stringify(invoice),
    });
  }

  async updateSaleInvoice(uid: string, invoice: Partial<SaleInvoice>, invoiceType: string): Promise<SaleInvoice> {
    return this.request<SaleInvoice>(`/Sale/Invoice/${invoiceType}/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(invoice),
    });
  }

  async deleteSaleInvoice(uid: string, invoiceType?: string): Promise<void> {
    const endpoint = invoiceType ? `/Sale/Invoice/${invoiceType}/${uid}` : `/Sale/Invoice/${uid}`;
    await this.request<void>(endpoint, { method: 'DELETE' });
  }

  // ===========================================================================
  // Sale - Orders
  // ===========================================================================

  async listSaleOrders(params?: PaginationParams, orderType?: string): Promise<PaginatedResponse<SaleOrder>> {
    const endpoint = orderType ? `/Sale/Order/${orderType}` : '/Sale/Order';
    const data = await this.request<MyobApiResponse<SaleOrder>>(`${endpoint}${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getSaleOrder(uid: string, orderType?: string): Promise<SaleOrder> {
    const endpoint = orderType ? `/Sale/Order/${orderType}/${uid}` : `/Sale/Order/${uid}`;
    return this.request<SaleOrder>(endpoint);
  }

  async createSaleOrder(order: Partial<SaleOrder>, orderType: string): Promise<SaleOrder> {
    return this.request<SaleOrder>(`/Sale/Order/${orderType}`, {
      method: 'POST',
      body: JSON.stringify(order),
    });
  }

  async updateSaleOrder(uid: string, order: Partial<SaleOrder>, orderType: string): Promise<SaleOrder> {
    return this.request<SaleOrder>(`/Sale/Order/${orderType}/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(order),
    });
  }

  async deleteSaleOrder(uid: string, orderType?: string): Promise<void> {
    const endpoint = orderType ? `/Sale/Order/${orderType}/${uid}` : `/Sale/Order/${uid}`;
    await this.request<void>(endpoint, { method: 'DELETE' });
  }

  // ===========================================================================
  // Sale - Quotes
  // ===========================================================================

  async listSaleQuotes(params?: PaginationParams, quoteType?: string): Promise<PaginatedResponse<SaleQuote>> {
    const endpoint = quoteType ? `/Sale/Quote/${quoteType}` : '/Sale/Quote';
    const data = await this.request<MyobApiResponse<SaleQuote>>(`${endpoint}${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getSaleQuote(uid: string, quoteType?: string): Promise<SaleQuote> {
    const endpoint = quoteType ? `/Sale/Quote/${quoteType}/${uid}` : `/Sale/Quote/${uid}`;
    return this.request<SaleQuote>(endpoint);
  }

  async createSaleQuote(quote: Partial<SaleQuote>, quoteType: string): Promise<SaleQuote> {
    return this.request<SaleQuote>(`/Sale/Quote/${quoteType}`, {
      method: 'POST',
      body: JSON.stringify(quote),
    });
  }

  async updateSaleQuote(uid: string, quote: Partial<SaleQuote>, quoteType: string): Promise<SaleQuote> {
    return this.request<SaleQuote>(`/Sale/Quote/${quoteType}/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(quote),
    });
  }

  async deleteSaleQuote(uid: string, quoteType?: string): Promise<void> {
    const endpoint = quoteType ? `/Sale/Quote/${quoteType}/${uid}` : `/Sale/Quote/${uid}`;
    await this.request<void>(endpoint, { method: 'DELETE' });
  }

  // ===========================================================================
  // Sale - Customer Payments
  // ===========================================================================

  async listCustomerPayments(params?: PaginationParams): Promise<PaginatedResponse<CustomerPayment>> {
    const data = await this.request<MyobApiResponse<CustomerPayment>>(
      `/Sale/CustomerPayment${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getCustomerPayment(uid: string): Promise<CustomerPayment> {
    return this.request<CustomerPayment>(`/Sale/CustomerPayment/${uid}`);
  }

  async createCustomerPayment(payment: Partial<CustomerPayment>): Promise<CustomerPayment> {
    return this.request<CustomerPayment>('/Sale/CustomerPayment', {
      method: 'POST',
      body: JSON.stringify(payment),
    });
  }

  async deleteCustomerPayment(uid: string): Promise<void> {
    await this.request<void>(`/Sale/CustomerPayment/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // Purchase - Bills
  // ===========================================================================

  async listPurchaseBills(params?: PaginationParams, billType?: string): Promise<PaginatedResponse<PurchaseBill>> {
    const endpoint = billType ? `/Purchase/Bill/${billType}` : '/Purchase/Bill';
    const data = await this.request<MyobApiResponse<PurchaseBill>>(`${endpoint}${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getPurchaseBill(uid: string, billType?: string): Promise<PurchaseBill> {
    const endpoint = billType ? `/Purchase/Bill/${billType}/${uid}` : `/Purchase/Bill/${uid}`;
    return this.request<PurchaseBill>(endpoint);
  }

  async createPurchaseBill(bill: Partial<PurchaseBill>, billType: string): Promise<PurchaseBill> {
    return this.request<PurchaseBill>(`/Purchase/Bill/${billType}`, {
      method: 'POST',
      body: JSON.stringify(bill),
    });
  }

  async updatePurchaseBill(uid: string, bill: Partial<PurchaseBill>, billType: string): Promise<PurchaseBill> {
    return this.request<PurchaseBill>(`/Purchase/Bill/${billType}/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(bill),
    });
  }

  async deletePurchaseBill(uid: string, billType?: string): Promise<void> {
    const endpoint = billType ? `/Purchase/Bill/${billType}/${uid}` : `/Purchase/Bill/${uid}`;
    await this.request<void>(endpoint, { method: 'DELETE' });
  }

  // ===========================================================================
  // Purchase - Orders
  // ===========================================================================

  async listPurchaseOrders(params?: PaginationParams, orderType?: string): Promise<PaginatedResponse<PurchaseOrder>> {
    const endpoint = orderType ? `/Purchase/Order/${orderType}` : '/Purchase/Order';
    const data = await this.request<MyobApiResponse<PurchaseOrder>>(`${endpoint}${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getPurchaseOrder(uid: string, orderType?: string): Promise<PurchaseOrder> {
    const endpoint = orderType ? `/Purchase/Order/${orderType}/${uid}` : `/Purchase/Order/${uid}`;
    return this.request<PurchaseOrder>(endpoint);
  }

  async createPurchaseOrder(order: Partial<PurchaseOrder>, orderType: string): Promise<PurchaseOrder> {
    return this.request<PurchaseOrder>(`/Purchase/Order/${orderType}`, {
      method: 'POST',
      body: JSON.stringify(order),
    });
  }

  async updatePurchaseOrder(uid: string, order: Partial<PurchaseOrder>, orderType: string): Promise<PurchaseOrder> {
    return this.request<PurchaseOrder>(`/Purchase/Order/${orderType}/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(order),
    });
  }

  async deletePurchaseOrder(uid: string, orderType?: string): Promise<void> {
    const endpoint = orderType ? `/Purchase/Order/${orderType}/${uid}` : `/Purchase/Order/${uid}`;
    await this.request<void>(endpoint, { method: 'DELETE' });
  }

  // ===========================================================================
  // Purchase - Supplier Payments
  // ===========================================================================

  async listSupplierPayments(params?: PaginationParams): Promise<PaginatedResponse<SupplierPayment>> {
    const data = await this.request<MyobApiResponse<SupplierPayment>>(
      `/Purchase/SupplierPayment${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getSupplierPayment(uid: string): Promise<SupplierPayment> {
    return this.request<SupplierPayment>(`/Purchase/SupplierPayment/${uid}`);
  }

  async createSupplierPayment(payment: Partial<SupplierPayment>): Promise<SupplierPayment> {
    return this.request<SupplierPayment>('/Purchase/SupplierPayment', {
      method: 'POST',
      body: JSON.stringify(payment),
    });
  }

  async deleteSupplierPayment(uid: string): Promise<void> {
    await this.request<void>(`/Purchase/SupplierPayment/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // Inventory - Items
  // ===========================================================================

  async listInventoryItems(params?: PaginationParams): Promise<PaginatedResponse<InventoryItem>> {
    const data = await this.request<MyobApiResponse<InventoryItem>>(`/Inventory/Item${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getInventoryItem(uid: string): Promise<InventoryItem> {
    return this.request<InventoryItem>(`/Inventory/Item/${uid}`);
  }

  async createInventoryItem(item: Partial<InventoryItem>): Promise<InventoryItem> {
    return this.request<InventoryItem>('/Inventory/Item', {
      method: 'POST',
      body: JSON.stringify(item),
    });
  }

  async updateInventoryItem(uid: string, item: Partial<InventoryItem>): Promise<InventoryItem> {
    return this.request<InventoryItem>(`/Inventory/Item/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(item),
    });
  }

  async deleteInventoryItem(uid: string): Promise<void> {
    await this.request<void>(`/Inventory/Item/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // Inventory - Adjustments
  // ===========================================================================

  async listInventoryAdjustments(params?: PaginationParams): Promise<PaginatedResponse<InventoryAdjustment>> {
    const data = await this.request<MyobApiResponse<InventoryAdjustment>>(
      `/Inventory/Adjustment${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getInventoryAdjustment(uid: string): Promise<InventoryAdjustment> {
    return this.request<InventoryAdjustment>(`/Inventory/Adjustment/${uid}`);
  }

  async createInventoryAdjustment(adjustment: Partial<InventoryAdjustment>): Promise<InventoryAdjustment> {
    return this.request<InventoryAdjustment>('/Inventory/Adjustment', {
      method: 'POST',
      body: JSON.stringify(adjustment),
    });
  }

  // ===========================================================================
  // Inventory - Locations
  // ===========================================================================

  async listInventoryLocations(params?: PaginationParams): Promise<PaginatedResponse<InventoryLocation>> {
    const data = await this.request<MyobApiResponse<InventoryLocation>>(
      `/Inventory/Location${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getInventoryLocation(uid: string): Promise<InventoryLocation> {
    return this.request<InventoryLocation>(`/Inventory/Location/${uid}`);
  }

  // ===========================================================================
  // Inventory - Price Matrix
  // ===========================================================================

  async listItemPriceMatrix(params?: PaginationParams): Promise<PaginatedResponse<ItemPriceMatrix>> {
    const data = await this.request<MyobApiResponse<ItemPriceMatrix>>(
      `/Inventory/ItemPriceMatrix${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  // ===========================================================================
  // Banking - Bank Accounts
  // ===========================================================================

  async listBankAccounts(params?: PaginationParams): Promise<PaginatedResponse<BankAccount>> {
    const data = await this.request<MyobApiResponse<BankAccount>>(
      `/Banking/BankAccount${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getBankAccount(uid: string): Promise<BankAccount> {
    return this.request<BankAccount>(`/Banking/BankAccount/${uid}`);
  }

  // ===========================================================================
  // Banking - Spend Money
  // ===========================================================================

  async listSpendMoneyTxns(params?: PaginationParams): Promise<PaginatedResponse<SpendMoneyTxn>> {
    const data = await this.request<MyobApiResponse<SpendMoneyTxn>>(
      `/Banking/SpendMoneyTxn${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getSpendMoneyTxn(uid: string): Promise<SpendMoneyTxn> {
    return this.request<SpendMoneyTxn>(`/Banking/SpendMoneyTxn/${uid}`);
  }

  async createSpendMoneyTxn(txn: Partial<SpendMoneyTxn>): Promise<SpendMoneyTxn> {
    return this.request<SpendMoneyTxn>('/Banking/SpendMoneyTxn', {
      method: 'POST',
      body: JSON.stringify(txn),
    });
  }

  async updateSpendMoneyTxn(uid: string, txn: Partial<SpendMoneyTxn>): Promise<SpendMoneyTxn> {
    return this.request<SpendMoneyTxn>(`/Banking/SpendMoneyTxn/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(txn),
    });
  }

  async deleteSpendMoneyTxn(uid: string): Promise<void> {
    await this.request<void>(`/Banking/SpendMoneyTxn/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // Banking - Receive Money
  // ===========================================================================

  async listReceiveMoneyTxns(params?: PaginationParams): Promise<PaginatedResponse<ReceiveMoneyTxn>> {
    const data = await this.request<MyobApiResponse<ReceiveMoneyTxn>>(
      `/Banking/ReceiveMoneyTxn${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getReceiveMoneyTxn(uid: string): Promise<ReceiveMoneyTxn> {
    return this.request<ReceiveMoneyTxn>(`/Banking/ReceiveMoneyTxn/${uid}`);
  }

  async createReceiveMoneyTxn(txn: Partial<ReceiveMoneyTxn>): Promise<ReceiveMoneyTxn> {
    return this.request<ReceiveMoneyTxn>('/Banking/ReceiveMoneyTxn', {
      method: 'POST',
      body: JSON.stringify(txn),
    });
  }

  async updateReceiveMoneyTxn(uid: string, txn: Partial<ReceiveMoneyTxn>): Promise<ReceiveMoneyTxn> {
    return this.request<ReceiveMoneyTxn>(`/Banking/ReceiveMoneyTxn/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(txn),
    });
  }

  async deleteReceiveMoneyTxn(uid: string): Promise<void> {
    await this.request<void>(`/Banking/ReceiveMoneyTxn/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // Banking - Transfer Money
  // ===========================================================================

  async listTransferMoneyTxns(params?: PaginationParams): Promise<PaginatedResponse<TransferMoneyTxn>> {
    const data = await this.request<MyobApiResponse<TransferMoneyTxn>>(
      `/Banking/TransferMoneyTxn${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getTransferMoneyTxn(uid: string): Promise<TransferMoneyTxn> {
    return this.request<TransferMoneyTxn>(`/Banking/TransferMoneyTxn/${uid}`);
  }

  async createTransferMoneyTxn(txn: Partial<TransferMoneyTxn>): Promise<TransferMoneyTxn> {
    return this.request<TransferMoneyTxn>('/Banking/TransferMoneyTxn', {
      method: 'POST',
      body: JSON.stringify(txn),
    });
  }

  async updateTransferMoneyTxn(uid: string, txn: Partial<TransferMoneyTxn>): Promise<TransferMoneyTxn> {
    return this.request<TransferMoneyTxn>(`/Banking/TransferMoneyTxn/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(txn),
    });
  }

  async deleteTransferMoneyTxn(uid: string): Promise<void> {
    await this.request<void>(`/Banking/TransferMoneyTxn/${uid}`, { method: 'DELETE' });
  }

  // ===========================================================================
  // Payroll - Categories
  // ===========================================================================

  async listPayrollCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>> {
    const data = await this.request<MyobApiResponse<PayrollCategory>>(
      `/Payroll/PayrollCategory${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async listPayrollWageCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>> {
    const data = await this.request<MyobApiResponse<PayrollCategory>>(
      `/Payroll/PayrollCategory/Wage${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async listPayrollEntitlementCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>> {
    const data = await this.request<MyobApiResponse<PayrollCategory>>(
      `/Payroll/PayrollCategory/Entitlement${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async listPayrollDeductionCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>> {
    const data = await this.request<MyobApiResponse<PayrollCategory>>(
      `/Payroll/PayrollCategory/Deduction${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async listPayrollExpenseCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>> {
    const data = await this.request<MyobApiResponse<PayrollCategory>>(
      `/Payroll/PayrollCategory/Expense${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async listPayrollSuperannuationCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>> {
    const data = await this.request<MyobApiResponse<PayrollCategory>>(
      `/Payroll/PayrollCategory/Superannuation${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async listPayrollTaxCategories(params?: PaginationParams): Promise<PaginatedResponse<PayrollCategory>> {
    const data = await this.request<MyobApiResponse<PayrollCategory>>(
      `/Payroll/PayrollCategory/Tax${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  // ===========================================================================
  // Payroll - Superannuation Funds
  // ===========================================================================

  async listSuperannuationFunds(params?: PaginationParams): Promise<PaginatedResponse<SuperannuationFund>> {
    const data = await this.request<MyobApiResponse<SuperannuationFund>>(
      `/Payroll/SuperannuationFund${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getSuperannuationFund(uid: string): Promise<SuperannuationFund> {
    return this.request<SuperannuationFund>(`/Payroll/SuperannuationFund/${uid}`);
  }

  // ===========================================================================
  // Payroll - Employment Classifications
  // ===========================================================================

  async listEmploymentClassifications(params?: PaginationParams): Promise<PaginatedResponse<EmploymentClassification>> {
    const data = await this.request<MyobApiResponse<EmploymentClassification>>(
      `/Payroll/EmploymentClassification${this.buildQueryParams(params)}`
    );
    return this.mapResponse(data);
  }

  async getEmploymentClassification(uid: string): Promise<EmploymentClassification> {
    return this.request<EmploymentClassification>(`/Payroll/EmploymentClassification/${uid}`);
  }

  // ===========================================================================
  // Payroll - Timesheets
  // ===========================================================================

  async listTimesheets(params?: PaginationParams): Promise<PaginatedResponse<Timesheet>> {
    const data = await this.request<MyobApiResponse<Timesheet>>(`/Payroll/Timesheet${this.buildQueryParams(params)}`);
    return this.mapResponse(data);
  }

  async getTimesheet(uid: string): Promise<Timesheet> {
    return this.request<Timesheet>(`/Payroll/Timesheet/${uid}`);
  }

  async createTimesheet(timesheet: Partial<Timesheet>): Promise<Timesheet> {
    return this.request<Timesheet>('/Payroll/Timesheet', {
      method: 'POST',
      body: JSON.stringify(timesheet),
    });
  }

  async updateTimesheet(uid: string, timesheet: Partial<Timesheet>): Promise<Timesheet> {
    return this.request<Timesheet>(`/Payroll/Timesheet/${uid}`, {
      method: 'PUT',
      body: JSON.stringify(timesheet),
    });
  }

  async deleteTimesheet(uid: string): Promise<void> {
    await this.request<void>(`/Payroll/Timesheet/${uid}`, { method: 'DELETE' });
  }
}

// =============================================================================
// Factory Function
// =============================================================================

/**
 * Create a MYOB client instance with tenant-specific credentials.
 *
 * MULTI-TENANT: Each request provides its own credentials via headers,
 * allowing a single server deployment to serve multiple tenants.
 *
 * @param credentials - Tenant credentials parsed from request headers
 */
export function createMyobClient(credentials: TenantCredentials): MyobClient {
  return new MyobClientImpl(credentials);
}
