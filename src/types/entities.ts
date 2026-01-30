/**
 * MYOB AccountRight Entity Types
 *
 * Standard data structures for MYOB AccountRight API entities.
 * Reference: https://developer.myob.com/api/myob-business-api/v2/
 */

// =============================================================================
// Pagination (OData style)
// =============================================================================

export interface PaginationParams {
  /** Number of items to return ($top) */
  top?: number;
  /** Number of items to skip ($skip) */
  skip?: number;
  /** OData filter expression ($filter) */
  filter?: string;
  /** Order by field ($orderby) */
  orderBy?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  count: number;
  nextPageLink?: string;
}

// =============================================================================
// Response Format
// =============================================================================

export type ResponseFormat = 'json' | 'markdown';

// =============================================================================
// Company File
// =============================================================================

export interface CompanyFile {
  id: string;
  name: string;
  libraryPath: string;
  productVersion: string;
  productLevel?: {
    code: number;
    name: string;
  };
  serialNumber?: string;
  country?: string;
}

export interface CompanyInfo {
  companyName: string;
  serialNumber?: string;
  address?: MyobAddress;
  phoneNumbers?: PhoneNumber[];
  email?: string;
  website?: string;
  abn?: string;
  financialYear?: number;
  lastMonthOfFinancialYear?: number;
  conversionDate?: string;
  conversionMonth?: number;
}

// =============================================================================
// Contact Types (Customer, Supplier, Employee, Personal)
// =============================================================================

export interface MyobContact {
  uid: string;
  companyName?: string;
  firstName?: string;
  lastName?: string;
  displayId: string;
  isActive: boolean;
  isIndividual?: boolean;
  addresses?: MyobAddress[];
  notes?: string;
  identifiers?: ContactIdentifier[];
  customList1?: CustomListItem;
  customList2?: CustomListItem;
  customList3?: CustomListItem;
  customField1?: CustomFieldItem;
  customField2?: CustomFieldItem;
  customField3?: CustomFieldItem;
  currentBalance?: number;
  uri?: string;
  rowVersion?: string;
}

export interface Customer extends MyobContact {
  sellingDetails?: SellingDetails;
  paymentDetails?: CustomerPaymentDetails;
  photoUri?: string;
}

export interface Supplier extends MyobContact {
  buyingDetails?: BuyingDetails;
  paymentDetails?: SupplierPaymentDetails;
  refundDetails?: RefundDetails;
  photoUri?: string;
}

export interface Employee extends MyobContact {
  employeePayrollDetails?: EmployeePayrollDetails;
  dateOfBirth?: string;
  gender?: string;
  startDate?: string;
  terminationDate?: string;
  employmentStatus?: string;
  employmentCategory?: string;
  employmentClassification?: LinkItem;
  photoUri?: string;
}

export interface PersonalContact extends MyobContact {
  // Basic contact with no additional details
}

export interface MyobAddress {
  location?: number;
  street?: string;
  city?: string;
  state?: string;
  postCode?: string;
  country?: string;
  phone1?: string;
  phone2?: string;
  phone3?: string;
  fax?: string;
  email?: string;
  website?: string;
  contactName?: string;
  salutation?: string;
}

export interface ContactIdentifier {
  label?: string;
  value?: string;
}

export interface CustomListItem {
  uid?: string;
  name?: string;
}

export interface CustomFieldItem {
  label?: string;
  value?: string;
}

export interface SellingDetails {
  saleLayout?: string;
  printedForm?: string;
  invoiceDelivery?: string;
  itemPriceLevel?: string;
  incomeAccount?: AccountLink;
  taxCode?: TaxCodeLink;
  freightTaxCode?: TaxCodeLink;
  useCustomerTaxCode?: boolean;
  terms?: PaymentTerms;
  salesperson?: SalespersonLink;
  saleComment?: string;
  shippingMethod?: string;
  hoursPerPayPeriod?: number;
  creditLimit?: number;
  creditAvailable?: number;
  creditOnHold?: boolean;
  creditPastDue?: number;
  abn?: string;
  abnBranch?: string;
  taxIdNumber?: string;
}

export interface BuyingDetails {
  purchaseLayout?: string;
  printedForm?: string;
  billDelivery?: string;
  expenseAccount?: AccountLink;
  taxCode?: TaxCodeLink;
  freightTaxCode?: TaxCodeLink;
  useSupplierTaxCode?: boolean;
  terms?: PaymentTerms;
  purchaseComment?: string;
  shippingMethod?: string;
  isReportable?: boolean;
  creditLimit?: number;
  abn?: string;
  abnBranch?: string;
  taxIdNumber?: string;
}

export interface CustomerPaymentDetails {
  paymentMethod?: string;
  cardNumber?: string;
  nameOnCard?: string;
  paymentNotes?: string;
  bsbNumber?: string;
  bankAccountNumber?: string;
  bankAccountName?: string;
}

export interface SupplierPaymentDetails {
  paymentMethod?: string;
  bsbNumber?: string;
  bankAccountNumber?: string;
  bankAccountName?: string;
  statementText?: string;
  paymentNotes?: string;
}

export interface RefundDetails {
  paymentMethod?: string;
  cardNumber?: string;
  nameOnCard?: string;
  bsbNumber?: string;
  bankAccountNumber?: string;
  bankAccountName?: string;
}

export interface EmployeePayrollDetails {
  paySlipDelivery?: string;
  paySlipEmail?: string;
  employeePayrollCategory?: LinkItem[];
  wage?: WageDetails[];
  entitlement?: EntitlementDetails[];
}

export interface WageDetails {
  wageCategory?: LinkItem;
  hourlyRate?: number;
  hoursInPayPeriod?: number;
  fixedHoursInPayPeriod?: number;
  automaticallySendPaySlip?: boolean;
}

export interface EntitlementDetails {
  entitlementCategory?: LinkItem;
  total?: number;
  openingBalance?: number;
  openingBalanceDate?: string;
}

export interface PaymentTerms {
  paymentIsDue?: string;
  discountDate?: number;
  balanceDueDate?: number;
  discountForEarlyPayment?: number;
  monthlyChargeForLatePayment?: number;
  discountExpiresDate?: string;
  discount?: number;
  discountForeignAmount?: number;
}

// =============================================================================
// General Ledger (Accounts, Journal, TaxCodes)
// =============================================================================

export interface Account {
  uid: string;
  displayId: string;
  name: string;
  classification?: string;
  type?: string;
  number?: number;
  description?: string;
  parentAccount?: AccountLink;
  isActive?: boolean;
  level?: number;
  openingBalance?: number;
  currentBalance?: number;
  taxCode?: TaxCodeLink;
  isHeader?: boolean;
  bankingDetails?: BankingDetails;
  foreignCurrency?: ForeignCurrency;
  lastReconciledDate?: string;
  uri?: string;
  rowVersion?: string;
}

export interface TaxCode {
  uid: string;
  code: string;
  description?: string;
  type?: string;
  rate?: number;
  taxCollectedAccount?: AccountLink;
  taxPaidAccount?: AccountLink;
  withholding?: boolean;
  isRateNegative?: boolean;
  linkedRates?: TaxCodeRate[];
  luxuryCarTax?: boolean;
  uri?: string;
  rowVersion?: string;
}

export interface TaxCodeRate {
  taxCollectedAccount?: AccountLink;
  taxPaidAccount?: AccountLink;
  rate?: number;
}

export interface GeneralJournal {
  uid: string;
  displayId?: string;
  dateOccurred: string;
  memo?: string;
  isTaxInclusive?: boolean;
  isYearEndAdjustment?: boolean;
  gstReportingMethod?: string;
  lines: JournalLine[];
  foreignCurrency?: ForeignCurrency;
  categoryUid?: string;
  uri?: string;
  rowVersion?: string;
}

export interface JournalLine {
  account: AccountLink;
  taxCode?: TaxCodeLink;
  amount: number;
  isCredit?: boolean;
  memo?: string;
  job?: JobLink;
  rowId?: number;
  rowVersion?: string;
}

export interface JournalTransaction {
  uid: string;
  transactionType?: string;
  displayId?: string;
  sourceTransaction?: TransactionLink;
  dateOccurred?: string;
  description?: string;
  lines?: JournalTransactionLine[];
  uri?: string;
}

export interface JournalTransactionLine {
  account?: AccountLink;
  amount?: number;
  isDebit?: boolean;
  sourceTransaction?: TransactionLink;
  job?: JobLink;
}

export interface Job {
  uid: string;
  number?: string;
  name: string;
  description?: string;
  isActive?: boolean;
  isHeader?: boolean;
  parentJob?: JobLink;
  linkedCustomer?: CustomerLink;
  contact?: string;
  manager?: string;
  percentComplete?: number;
  startDate?: string;
  finishDate?: string;
  trackReimbursables?: boolean;
  uri?: string;
  rowVersion?: string;
}

export interface Category {
  uid: string;
  displayId: string;
  name: string;
  description?: string;
  isActive?: boolean;
  uri?: string;
  rowVersion?: string;
}

// =============================================================================
// Sale (Invoices, Orders, Quotes)
// =============================================================================

export type InvoiceType = 'Item' | 'Service' | 'Professional' | 'TimeBilling' | 'Miscellaneous';
export type SaleLayoutType = 'NoDefault' | 'Service' | 'Item' | 'Professional' | 'TimeBilling' | 'Miscellaneous';

export interface SaleInvoice {
  uid: string;
  number?: string;
  date: string;
  supplierInvoiceNumber?: string;
  customer: CustomerLink;
  shipToAddress?: string;
  terms?: PaymentTerms;
  isTaxInclusive?: boolean;
  isReportable?: boolean;
  lines: SaleInvoiceLine[];
  subtotal?: number;
  totalTax?: number;
  totalAmount?: number;
  balanceDueAmount?: number;
  status?: string;
  invoiceDeliveryStatus?: string;
  journalMemo?: string;
  comment?: string;
  shippingMethod?: string;
  promisedDate?: string;
  referralSource?: string;
  salesperson?: SalespersonLink;
  category?: CategoryLink;
  freight?: number;
  freightTaxCode?: TaxCodeLink;
  orderNumber?: string;
  lastPaymentDate?: string;
  foreignCurrency?: ForeignCurrency;
  appliedToDate?: number;
  creditAmount?: number;
  uri?: string;
  rowVersion?: string;
}

export interface SaleInvoiceLine {
  rowId?: number;
  type?: string;
  description?: string;
  accountUid?: string;
  account?: AccountLink;
  unitOfMeasure?: string;
  unitCount?: number;
  unitPrice?: number;
  discountPercent?: number;
  total?: number;
  taxCode?: TaxCodeLink;
  item?: ItemLink;
  job?: JobLink;
  costCentre?: CostCentreLink;
  rowVersion?: string;
}

export interface SaleOrder {
  uid: string;
  number?: string;
  date: string;
  customer: CustomerLink;
  shipToAddress?: string;
  terms?: PaymentTerms;
  isTaxInclusive?: boolean;
  lines: SaleOrderLine[];
  subtotal?: number;
  totalTax?: number;
  totalAmount?: number;
  status?: string;
  invoiceStatus?: string;
  journalMemo?: string;
  comment?: string;
  shippingMethod?: string;
  promisedDate?: string;
  referralSource?: string;
  salesperson?: SalespersonLink;
  category?: CategoryLink;
  freight?: number;
  freightTaxCode?: TaxCodeLink;
  lastModified?: string;
  foreignCurrency?: ForeignCurrency;
  uri?: string;
  rowVersion?: string;
}

export interface SaleOrderLine {
  rowId?: number;
  type?: string;
  description?: string;
  account?: AccountLink;
  unitOfMeasure?: string;
  unitCount?: number;
  unitPrice?: number;
  discountPercent?: number;
  total?: number;
  taxCode?: TaxCodeLink;
  item?: ItemLink;
  shipQuantity?: number;
  invoicedQuantity?: number;
  backorderQuantity?: number;
  job?: JobLink;
  costCentre?: CostCentreLink;
  rowVersion?: string;
}

export interface SaleQuote {
  uid: string;
  number?: string;
  date: string;
  customer: CustomerLink;
  shipToAddress?: string;
  terms?: PaymentTerms;
  isTaxInclusive?: boolean;
  lines: SaleQuoteLine[];
  subtotal?: number;
  totalTax?: number;
  totalAmount?: number;
  status?: string;
  journalMemo?: string;
  comment?: string;
  shippingMethod?: string;
  promisedDate?: string;
  referralSource?: string;
  salesperson?: SalespersonLink;
  category?: CategoryLink;
  freight?: number;
  freightTaxCode?: TaxCodeLink;
  foreignCurrency?: ForeignCurrency;
  uri?: string;
  rowVersion?: string;
}

export interface SaleQuoteLine {
  rowId?: number;
  type?: string;
  description?: string;
  account?: AccountLink;
  unitOfMeasure?: string;
  unitCount?: number;
  unitPrice?: number;
  discountPercent?: number;
  total?: number;
  taxCode?: TaxCodeLink;
  item?: ItemLink;
  job?: JobLink;
  costCentre?: CostCentreLink;
  rowVersion?: string;
}

export interface CustomerPayment {
  uid: string;
  paymentNumber?: string;
  date: string;
  depositTo?: string;
  account?: AccountLink;
  customer: CustomerLink;
  receiptNumber?: string;
  amountReceived: number;
  memo?: string;
  paymentMethod?: string;
  invoices?: PaymentInvoice[];
  foreignCurrency?: ForeignCurrency;
  uri?: string;
  rowVersion?: string;
}

export interface PaymentInvoice {
  uid: string;
  number?: string;
  amountApplied: number;
  type?: string;
}

export interface CreditRefund {
  uid: string;
  date: string;
  customer: CustomerLink;
  account?: AccountLink;
  amount: number;
  memo?: string;
  paymentMethod?: string;
  chequeNumber?: string;
  uri?: string;
  rowVersion?: string;
}

// =============================================================================
// Purchase (Bills, Orders)
// =============================================================================

export interface PurchaseBill {
  uid: string;
  number?: string;
  date: string;
  supplierInvoiceNumber?: string;
  supplier: SupplierLink;
  shipToAddress?: string;
  terms?: PaymentTerms;
  isTaxInclusive?: boolean;
  isReportable?: boolean;
  lines: PurchaseBillLine[];
  subtotal?: number;
  totalTax?: number;
  totalAmount?: number;
  balanceDueAmount?: number;
  status?: string;
  journalMemo?: string;
  comment?: string;
  shippingMethod?: string;
  promisedDate?: string;
  category?: CategoryLink;
  freight?: number;
  freightTaxCode?: TaxCodeLink;
  billDeliveryStatus?: string;
  orderNumber?: string;
  lastPaymentDate?: string;
  foreignCurrency?: ForeignCurrency;
  appliedToDate?: number;
  uri?: string;
  rowVersion?: string;
}

export interface PurchaseBillLine {
  rowId?: number;
  type?: string;
  description?: string;
  account?: AccountLink;
  unitOfMeasure?: string;
  unitCount?: number;
  unitPrice?: number;
  discountPercent?: number;
  total?: number;
  taxCode?: TaxCodeLink;
  item?: ItemLink;
  job?: JobLink;
  costCentre?: CostCentreLink;
  rowVersion?: string;
}

export interface PurchaseOrder {
  uid: string;
  number?: string;
  date: string;
  supplierInvoiceNumber?: string;
  supplier: SupplierLink;
  shipToAddress?: string;
  terms?: PaymentTerms;
  isTaxInclusive?: boolean;
  lines: PurchaseOrderLine[];
  subtotal?: number;
  totalTax?: number;
  totalAmount?: number;
  status?: string;
  billStatus?: string;
  journalMemo?: string;
  comment?: string;
  shippingMethod?: string;
  promisedDate?: string;
  category?: CategoryLink;
  freight?: number;
  freightTaxCode?: TaxCodeLink;
  lastModified?: string;
  foreignCurrency?: ForeignCurrency;
  uri?: string;
  rowVersion?: string;
}

export interface PurchaseOrderLine {
  rowId?: number;
  type?: string;
  description?: string;
  account?: AccountLink;
  unitOfMeasure?: string;
  unitCount?: number;
  unitPrice?: number;
  discountPercent?: number;
  total?: number;
  taxCode?: TaxCodeLink;
  item?: ItemLink;
  receiveQuantity?: number;
  billedQuantity?: number;
  backorderQuantity?: number;
  job?: JobLink;
  costCentre?: CostCentreLink;
  rowVersion?: string;
}

export interface SupplierPayment {
  uid: string;
  paymentNumber?: string;
  date: string;
  payFrom?: string;
  account?: AccountLink;
  supplier: SupplierLink;
  amountPaid: number;
  memo?: string;
  paymentMethod?: string;
  chequeNumber?: string;
  bills?: PaymentBill[];
  foreignCurrency?: ForeignCurrency;
  uri?: string;
  rowVersion?: string;
}

export interface PaymentBill {
  uid: string;
  number?: string;
  amountApplied: number;
  type?: string;
}

export interface DebitRefund {
  uid: string;
  date: string;
  supplier: SupplierLink;
  account?: AccountLink;
  amount: number;
  memo?: string;
  paymentMethod?: string;
  chequeNumber?: string;
  uri?: string;
  rowVersion?: string;
}

// =============================================================================
// Inventory
// =============================================================================

export interface InventoryItem {
  uid: string;
  number?: string;
  name: string;
  description?: string;
  isActive?: boolean;
  useDescription?: boolean;
  isBought?: boolean;
  isSold?: boolean;
  isInventoried?: boolean;
  assetAccount?: AccountLink;
  buyingDetails?: ItemBuyingDetails;
  sellingDetails?: ItemSellingDetails;
  quantityOnHand?: number;
  quantityCommitted?: number;
  quantityOnOrder?: number;
  quantityAvailable?: number;
  averageCost?: number;
  currentValue?: number;
  baseSellingPrice?: number;
  isPhysicalItem?: boolean;
  customList1?: CustomListItem;
  customList2?: CustomListItem;
  customList3?: CustomListItem;
  customField1?: CustomFieldItem;
  customField2?: CustomFieldItem;
  customField3?: CustomFieldItem;
  photoUri?: string;
  uri?: string;
  rowVersion?: string;
}

export interface ItemBuyingDetails {
  buyingUnitOfMeasure?: string;
  itemsPerBuyingUnit?: number;
  lastPurchasePrice?: number;
  costOfSalesAccount?: AccountLink;
  taxCode?: TaxCodeLink;
  buyTaxCode?: TaxCodeLink;
  standardCost?: number;
  minimumLevelForRestockingAlert?: number;
  primarySupplier?: SupplierLink;
  defaultReorderQuantity?: number;
}

export interface ItemSellingDetails {
  sellingUnitOfMeasure?: string;
  itemsPerSellingUnit?: number;
  baseSellingPrice?: number;
  isTaxInclusive?: boolean;
  incomeAccount?: AccountLink;
  taxCode?: TaxCodeLink;
  sellTaxCode?: TaxCodeLink;
  calculateSalesTaxOn?: string;
}

export interface InventoryAdjustment {
  uid: string;
  adjustmentNumber?: string;
  date: string;
  memo?: string;
  category?: CategoryLink;
  lines: InventoryAdjustmentLine[];
  uri?: string;
  rowVersion?: string;
}

export interface InventoryAdjustmentLine {
  rowId?: number;
  item: ItemLink;
  quantity: number;
  unitCost?: number;
  amount?: number;
  account: AccountLink;
  memo?: string;
  job?: JobLink;
  rowVersion?: string;
}

export interface ItemPriceMatrix {
  uid: string;
  item: ItemLink;
  quantityOver?: number;
  itemPriceLevel?: string;
  priceLevel?: string;
  priceIncTax?: number;
  priceExTax?: number;
  levelAIncTax?: number;
  levelAExTax?: number;
  levelBIncTax?: number;
  levelBExTax?: number;
  levelCIncTax?: number;
  levelCExTax?: number;
  levelDIncTax?: number;
  levelDExTax?: number;
  levelEIncTax?: number;
  levelEExTax?: number;
  levelFIncTax?: number;
  levelFExTax?: number;
  uri?: string;
  rowVersion?: string;
}

export interface InventoryLocation {
  uid: string;
  identifier?: string;
  name: string;
  isActive?: boolean;
  address?: MyobAddress;
  uri?: string;
  rowVersion?: string;
}

// =============================================================================
// Banking
// =============================================================================

export interface BankAccount {
  uid: string;
  displayId: string;
  name: string;
  accountType?: string;
  currentBalance?: number;
  bankAccountNumber?: string;
  bankAccountName?: string;
  bsb?: string;
  companyTradingName?: string;
  createBankFiles?: boolean;
  directEntryUserId?: string;
  statementParticulars?: string;
  statementCode?: string;
  statementReference?: string;
  isActive?: boolean;
  uri?: string;
  rowVersion?: string;
}

export interface SpendMoneyTxn {
  uid: string;
  displayId?: string;
  date: string;
  supplier?: SupplierLink;
  payee?: string;
  payeeAddress?: string;
  account: AccountLink;
  statementText?: string;
  amount: number;
  isTaxInclusive?: boolean;
  lines: SpendMoneyLine[];
  paymentMethod?: string;
  chequeNumber?: string;
  memo?: string;
  category?: CategoryLink;
  foreignCurrency?: ForeignCurrency;
  deliveryStatus?: string;
  uri?: string;
  rowVersion?: string;
}

export interface SpendMoneyLine {
  rowId?: number;
  account: AccountLink;
  amount: number;
  taxCode?: TaxCodeLink;
  memo?: string;
  job?: JobLink;
  rowVersion?: string;
}

export interface ReceiveMoneyTxn {
  uid: string;
  displayId?: string;
  date: string;
  customer?: CustomerLink;
  payer?: string;
  payerAddress?: string;
  account: AccountLink;
  statementText?: string;
  amount: number;
  isTaxInclusive?: boolean;
  lines: ReceiveMoneyLine[];
  paymentMethod?: string;
  memo?: string;
  category?: CategoryLink;
  foreignCurrency?: ForeignCurrency;
  uri?: string;
  rowVersion?: string;
}

export interface ReceiveMoneyLine {
  rowId?: number;
  account: AccountLink;
  amount: number;
  taxCode?: TaxCodeLink;
  memo?: string;
  job?: JobLink;
  rowVersion?: string;
}

export interface TransferMoneyTxn {
  uid: string;
  displayId?: string;
  date: string;
  fromAccount: AccountLink;
  toAccount: AccountLink;
  amount: number;
  memo?: string;
  category?: CategoryLink;
  uri?: string;
  rowVersion?: string;
}

export interface BankStatement {
  uid: string;
  statementDate?: string;
  statementBalance?: number;
  account: AccountLink;
  lines?: BankStatementLine[];
  uri?: string;
  rowVersion?: string;
}

export interface BankStatementLine {
  rowId?: number;
  date?: string;
  description?: string;
  amount?: number;
  transactionType?: string;
  statementBalance?: number;
}

// =============================================================================
// Payroll
// =============================================================================

export interface PayrollCategory {
  uid: string;
  name: string;
  type?: string;
  stpCategory?: string;
  isActive?: boolean;
  uri?: string;
  rowVersion?: string;
}

export interface PayrollCategoryWage extends PayrollCategory {
  wageType?: string;
  regularRateMultiplier?: number;
  fixedHourlyRate?: number;
  automaticallyAdjustBaseAmounts?: boolean;
  expenseAccount?: AccountLink;
}

export interface PayrollCategoryEntitlement extends PayrollCategory {
  calculateEntitlementUsingPayPeriod?: string;
  carryOverEntitlement?: string;
  linkedWageCategory?: LinkItem[];
}

export interface PayrollCategoryDeduction extends PayrollCategory {
  deductionType?: string;
  calculateOn?: string;
  exemptEntitlement?: boolean;
  linkedPayrollCategory?: LinkItem[];
  expenseAccount?: AccountLink;
  payableAccount?: AccountLink;
}

export interface PayrollCategoryExpense extends PayrollCategory {
  limitType?: string;
  limitAmount?: number;
  linkedWageCategory?: LinkItem[];
  expenseAccount?: AccountLink;
  payableAccount?: AccountLink;
}

export interface PayrollCategorySuperannuation extends PayrollCategory {
  contributionType?: string;
  calculationBasisType?: string;
  calculationBasisPercentage?: number;
  limit?: number;
  linkedWageCategory?: LinkItem[];
  expenseAccount?: AccountLink;
  payableAccount?: AccountLink;
}

export interface PayrollCategoryTax extends PayrollCategory {
  // Tax-specific properties
}

export interface SuperannuationFund {
  uid: string;
  name: string;
  usi?: string;
  abn?: string;
  phoneNumber?: string;
  website?: string;
  isActive?: boolean;
  employerMembershipNumber?: string;
  fundType?: string;
  electronicServiceAddress?: string;
  uri?: string;
  rowVersion?: string;
}

export interface Timesheet {
  uid: string;
  employee: EmployeeLink;
  startDate: string;
  endDate: string;
  lines: TimesheetLine[];
  uri?: string;
  rowVersion?: string;
}

export interface TimesheetLine {
  rowId?: number;
  payrollCategory: LinkItem;
  job?: JobLink;
  customer?: CustomerLink;
  notes?: string;
  startStopDescription?: string;
  entries: TimesheetEntry[];
  rowVersion?: string;
}

export interface TimesheetEntry {
  date: string;
  hours: number;
}

export interface EmploymentClassification {
  uid: string;
  name: string;
  description?: string;
  isActive?: boolean;
  uri?: string;
  rowVersion?: string;
}

// =============================================================================
// Reports
// =============================================================================

export interface TaxCodeSummaryReport {
  taxCode?: string;
  taxCodeDescription?: string;
  taxCollected?: number;
  taxPaid?: number;
  netTax?: number;
}

export interface ProfitLossSummaryReport {
  accountDisplayId?: string;
  accountName?: string;
  year?: number;
  month?: number;
  amount?: number;
}

export interface BalanceSheetSummaryReport {
  accountDisplayId?: string;
  accountName?: string;
  year?: number;
  month?: number;
  amount?: number;
}

export interface TransactionCodingSummaryReport {
  transactionDate?: string;
  transactionType?: string;
  transactionNumber?: string;
  description?: string;
  amount?: number;
  isMatch?: boolean;
}

// =============================================================================
// Link Types (References)
// =============================================================================

export interface LinkItem {
  uid?: string;
  name?: string;
  uri?: string;
}

export interface AccountLink {
  uid?: string;
  displayId?: string;
  name?: string;
  uri?: string;
}

export interface TaxCodeLink {
  uid?: string;
  code?: string;
  uri?: string;
}

export interface CustomerLink {
  uid?: string;
  displayId?: string;
  name?: string;
  uri?: string;
}

export interface SupplierLink {
  uid?: string;
  displayId?: string;
  name?: string;
  uri?: string;
}

export interface EmployeeLink {
  uid?: string;
  displayId?: string;
  name?: string;
  uri?: string;
}

export interface ItemLink {
  uid?: string;
  number?: string;
  name?: string;
  uri?: string;
}

export interface JobLink {
  uid?: string;
  number?: string;
  name?: string;
  uri?: string;
}

export interface CategoryLink {
  uid?: string;
  displayId?: string;
  name?: string;
  uri?: string;
}

export interface SalespersonLink {
  uid?: string;
  name?: string;
  displayId?: string;
  uri?: string;
}

export interface CostCentreLink {
  uid?: string;
  name?: string;
  uri?: string;
}

export interface TransactionLink {
  uid?: string;
  transactionType?: string;
  uri?: string;
}

export interface PhoneNumber {
  phoneNumber?: string;
  country?: string;
}

export interface BankingDetails {
  bankAccountNumber?: string;
  bankAccountName?: string;
  bsbNumber?: string;
  directEntryUserId?: string;
  companyTradingName?: string;
  includeSelfBalancingTransaction?: boolean;
  statementParticulars?: string;
  statementCode?: string;
  statementReference?: string;
  createBankFiles?: boolean;
}

export interface ForeignCurrency {
  uid?: string;
  code?: string;
  name?: string;
  exchangeRate?: number;
  currencyAmount?: number;
}

// =============================================================================
// API Response Types
// =============================================================================

export interface MyobApiResponse<T> {
  Items: T[];
  NextPageLink?: string;
  Count?: number;
}

export interface MyobErrorResponse {
  Errors?: MyobError[];
  Information?: MyobInfo[];
  Warnings?: MyobWarning[];
}

export interface MyobError {
  Name?: string;
  Message?: string;
  AdditionalDetails?: string;
  ErrorCode?: number;
  Severity?: string;
}

export interface MyobInfo {
  Name?: string;
  Message?: string;
}

export interface MyobWarning {
  Name?: string;
  Message?: string;
}
