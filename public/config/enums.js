// Global enums registry for the frontend.
// This mirrors backend enumerations and is intended to be loaded before entities-config.js
// so entities-config can reference window.enums.<EnumName> as options for Enum fields.

window.enums = {
  StockEvaluationMode: [
    'FIFO', 'LIFO', 'Specific', 'Medium', 'Standard'
  ],
  SeriesHeaderType: [
    'Annual', 'Monthly', 'None'
  ],
  PermissionPage: [
    'UsersManagement', 'RolesManagement', 'InventoryPostingGroup', 'ItemUnitOfMeasure', 'UnitOfMeasure', 'Company', 'Currency',
    'GeneralBusinessPostingGroup', 'GeneralLedgerAccount', 'GeneralLedgerSetup', 'GeneralPostingSetup',
    'GeneralProductPostingGroup', 'InventoryPostingSetup', 'InventorySetup', 'ItemDiscountGroup', 'Location', 'PurchaseSetup',
    'SalesSetup', 'SeriesHeader', 'SeriesLine', 'VatBusinessPostingGroup', 'VatPostingSetup', 'VatProductPostingGroup',
    'ItemTrackingCode', 'ItemFamily', 'ItemSubFamily', 'Item', 'Vendor', 'Territory', 'PaymentMethod', 'PaymentTerms',
    'SalesPersonPurchaser', 'ShipmentAgent'
  ],
  PermissionAction: [
    'READ', 'WRITE', 'EDIT', 'DELETE'
  ],
  GLManagementOrBalance: [
    'Management', 'Balance'
  ],
  GLDebitOrCredit: [
    'Both', 'Debit', 'Credit'
  ],
  GLAccountType: [
    'Imputable', 'Title', 'Total', 'TotalBeginning', 'TotalEnd'
  ],
  GLAccountCategory: [
    'Assets', 'Liabilities', 'Equity', 'Revenue', 'CostOfGoodsSold', 'Expenses'
  ],
  DefaultQuantityToShip: [
    'Balance', 'Empty'
  ],
  DefaultQuantityToReceive: [
    'Remainder', 'Blank'
  ],
  DefaultAccountingDate: [
    'Working_Date', 'No_Date'
  ],
  AverageCostPeriod: [
    'Day', 'Week', 'Month', 'Quarter', 'Year', 'Accounting_Period'
  ],
  AutomaticCostAdjustment: [
    'Never', 'Day', 'Week', 'Month', 'Quarter', 'Year', 'Always'
  ],
};
