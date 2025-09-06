// const noField = { field: 'no', headerName: 'N°', hide: false, type: 'string' };
const noField = { field: 'no', label: { fr: 'N°', en: '', ar: '' }, showList: true, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 };
const descriptionField = { field: 'description', label: { fr: 'Description', en: '', ar: '' }, showList: true, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 };
const nameField = { field: 'name', label: { fr: 'Nom', en: '', ar: '' }, showList: true, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 };

const auditFields = [
    { field: 'createdAt', label: { fr: 'Créé Le', en: '', ar: '' }, showList: false, showCard: false, type: 'String', tooltip: { fr: '', en: '', ar: '' } },
    { field: 'createdBy', label: { fr: 'Créé Par', en: '', ar: '' }, showList: false, showCard: false, type: 'String', tooltip: { fr: '', en: '', ar: '' } },
    { field: 'updatedAt', label: { fr: 'Modifié Le', en: '', ar: '' }, showList: false, showCard: false, type: 'String', tooltip: { fr: '', en: '', ar: '' } },
    { field: 'updatedBy', label: { fr: 'Modifié Par', en: '', ar: '' }, showList: false, showCard: false, type: 'String', tooltip: { fr: '', en: '', ar: '' } }
];

const contactFields = [
    { field: 'email', label: { fr: 'E-mail', en: '', ar: '' }, showList: true, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
    { field: 'phone', label: { fr: 'Téléphone', en: '', ar: '' }, showList: true, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 }
];

const defaultFields = {
    noDescription: [noField, descriptionField],
    noName: [noField, nameField],
    contact: [noField, nameField, ...contactFields],
};

window.entities = {
    VatProductPostingGroup: {
        apiURI: 'vat_product_posting_group',
        titleList: { fr: 'Groupe compta. Produit TVA', en: 'VAT Product Posting Group', ar: 'مجموعة محاسبة المنتج للضريبة' },
        titleForm: { fr: 'Fiche groupe compta. produit TVA', en: 'VAT Product Posting Group Card', ar: 'بطاقة مجموعة محاسبة المنتج للضريبة' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 }
        ]
    },
    Currency: {
        apiURI: 'currency',
        titleList: { fr: 'Liste Des Devises', en: 'Currency List', ar: 'قائمة العملات' },
        titleForm: { fr: 'Fiche Devise', en: 'Currency Card', ar: 'بطاقة العملة' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 }
        ]
    },
    UnitOfMeasure: {
        apiURI: 'unit_of_measure',
        titleList: { fr: 'Unités De Mesure', en: 'Units of Measure', ar: 'وحدات القياس' },
        titleForm: { fr: 'Fiche Unité De Mesure', en: 'Unit of Measure Card', ar: 'بطاقة وحدة القياس' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 }
        ]
    },
    ItemUnitOfMeasure: {
        apiURI: 'item_unit_of_measure',
        titleList: { fr: 'Unités De Mesure Article', en: 'Item Units of Measure', ar: 'وحدات قياس المواد' },
        titleForm: { fr: 'Fiche Unité De Mesure Article', en: 'Item Unit of Measure Card', ar: 'بطاقة وحدة قياس المادة' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'qtyPerUnitOfMeasure', label: { fr: 'Quantité par unité', en: 'Qty per Unit of Measure', ar: 'الكمية لكل وحدة قياس' }, showList: true, showCard: true, type: 'Number', tab: 1 }
        ]
    },
    InventoryPostingGroup: {
        apiURI: 'inventory_posting_group',
        titleList: { fr: 'Groupe compta. Stock', en: 'Inventory Posting Group', ar: 'مجموعة محاسبة المخزون' },
        titleForm: { fr: 'Fiche groupe compta. stock', en: 'Inventory Posting Group Card', ar: 'بطاقة مجموعة محاسبة المخزون' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 }
        ]
    },
    GeneralProductPostingGroup: {
        apiURI: 'general_product_posting_group',
        titleList: { fr: 'Groupe compta. Produit', en: 'General Product Posting Group', ar: 'مجموعة محاسبة المنتج' },
        titleForm: { fr: 'Fiche groupe compta. produit', en: 'General Product Posting Group Card', ar: 'بطاقة مجموعة محاسبة المنتج' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'defVatProdPostingGroup', label: { fr: 'Gpe compta. produit TVA par défaut', en: 'Default VAT Product Posting Group', ar: 'مجموعة محاسبة المنتج للضريبة الافتراضية' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'VatProductPostingGroup', tab: 1 }
        ]
    },
    VatBusinessPostingGroup: {
        apiURI: 'vat_business_posting_group',
        titleList: { fr: 'Groupe compta. Marché TVA', en: 'VAT Business Posting Group', ar: 'مجموعة محاسبة السوق للضريبة' },
        titleForm: { fr: 'Fiche groupe compta. marché TVA', en: 'VAT Business Posting Group Card', ar: 'بطاقة مجموعة محاسبة السوق للضريبة' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 }
        ]
    },
    GeneralBusinessPostingGroup: {
        apiURI: 'general_business_posting_group',
        titleList: { fr: 'Groupe compta. Marché', en: 'General Business Posting Group', ar: 'مجموعة محاسبة السوق' },
        titleForm: { fr: 'Fiche groupe compta. marché', en: 'General Business Posting Group Card', ar: 'بطاقة مجموعة محاسبة السوق' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'defVatBusPostingGroup', label: { fr: 'Gpe compta. marché TVA par défaut', en: 'Default VAT Business Posting Group', ar: 'مجموعة محاسبة السوق للضريبة الافتراضية' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'VatBusinessPostingGroup', tab: 1 }
        ]
    },
    Vendor: {
        apiURI: 'vendor',
        titleList: { fr: 'Liste des fournisseurs', en: 'Vendor', ar: 'المورد' },
        titleForm: { fr: 'Fiche Fournisseur', en: 'Vendor Card', ar: 'بطاقة المورد' },
        breadcrumb: ['Fournisseur'],
        tabs: [{ id: 1, title: { fr: 'Général', en: 'General', ar: 'عام' }, open: true }, { id: 2, title: { fr: 'Comptabilité', en: 'Accounting', ar: 'المحاسبة' }, open: false }],
        fields: [
            ...defaultFields.noName,
            { field: 'name2', label: { fr: 'Nom 2', en: '', ar: '' }, showList: false, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'address', label: { fr: 'Adresse', en: '', ar: '' }, showList: false, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'contact', label: { fr: 'Contact', en: '', ar: '' }, showList: false, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'phoneNo', label: { fr: 'N° téléphone', en: '', ar: '' }, showList: true, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'territoryCode', label: { fr: 'Code secteur', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'Territory', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'globalDimension1Code', label: { fr: 'Code axe principal 1', en: '', ar: '' }, showList: false, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 2 },
            { field: 'globalDimension2Code', label: { fr: 'Code axe principal 2', en: '', ar: '' }, showList: false, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 2 },
            { field: 'vendorPostingGroup', label: { fr: 'Groupe compta. fournisseur', en: '', ar: '' }, showList: false, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            // { field: 'currencyCode', label: { fr: 'Code devise', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'Currency', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'paymentTermsCode', label: { fr: 'Code condition paiement', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'PaymentTerms', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'purchaserCode', label: { fr: 'Code acheteur', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'SalesPersonPurchaser', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'shippingAgentCode', label: { fr: 'Code transporteur', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'ShipmentAgent', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'payToVendorNo', label: { fr: 'N° fournisseur à payer', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'Vendor', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'paymentMethodCode', label: { fr: 'Code mode de règlement', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'PaymentMethod', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'balance', label: { fr: 'Solde', en: '', ar: '' }, showList: true, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'balanceLCY', label: { fr: 'Solde DS', en: '', ar: '' }, showList: false, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'pricesIncludingVAT', label: { fr: 'Prix TTC', en: '', ar: '' }, showList: false, showCard: true, type: 'Boolean', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'vatRegistrationNo', label: { fr: 'Matricule fiscal', en: '', ar: '' }, showList: false, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            // { field: 'genBusPostingGroup', label: { fr: 'Groupe compta. marché', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'GeneralBusinessPostingGroup', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            { field: 'email', label: { fr: 'Adresse e-mail', en: '', ar: '' }, showList: false, showCard: true, type: 'String', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            // { field: 'noSeries', label: { fr: 'Souches de n°', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'SeriesHeader', tooltip: { fr: '', en: '', ar: '' }, tab: 2 },
            // { field: 'vatBusPostingGroup', label: { fr: 'Groupe compta. marché TVA', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'GeneralBusinessPostingGroup', tooltip: { fr: '', en: '', ar: '' }, tab: 1 },
            // { field: 'locationCode', label: { fr: 'Code magasin', en: '', ar: '' }, showList: false, showCard: true, type: 'Lookup', lookupEntity: 'Location', tooltip: { fr: '', en: '', ar: '' }, tab: 2 },
            ...auditFields
        ]
    },
    PaymentMethod: {
        apiURI: 'payment_method',
        titleList: { fr: 'Liste des mode de règlement', en: '', ar: '' },
        titleForm: { fr: 'Mode de règlement', en: '', ar: '' },
        breadcrumb: ['Finance'],
        fields: [...defaultFields.noDescription, ...auditFields]
    },

    PaymentTerms: {
        apiURI: 'payment_terms',
        titleList: { fr: 'Les conditions de paiement', en: '', ar: '' },
        titleForm: { fr: 'Condition de paiement', en: '', ar: '' },
        breadcrumb: ['Finance'],
        fields: [
            noField,
            { field: 'dueDateCalculation', headerName: 'Calcul date échéance', showList: true, showCard: true, type: 'Date' },
            { field: 'discountPercent', headerName: '% Remise', showList: true, showCard: true, type: 'Number' },
            ...auditFields
        ]
    },

    SalesPersonPurchaser: {
        apiURI: 'sales_person_purchaser',
        titleList: { fr: 'Vendeur/Acheteur', en: '', ar: '' },
        titleForm: { fr: 'Vendeur/Acheteur', en: '', ar: '' },
        fields: [...defaultFields.contact, ...auditFields]
    },

    ShipmentAgent: {
        apiURI: 'shipment_agent',
        titleList: { fr: 'Vendeur/Acheteur', en: '', ar: '' },
        titleForm: { fr: 'Vendeur/Acheteur', en: '', ar: '' },
        fields: [...defaultFields.contact, ...auditFields]
    },

    Territory: {
        apiURI: 'territory',
        titleList: { fr: 'Liste Des Secteurs', en: '', ar: '' },
        titleForm: { fr: 'Secteur', en: '', ar: '' },
        breadcrumb: ['Configuration'],
        fields: [...defaultFields.noName, ...auditFields]
    },

    Item: {
        apiURI: 'item',
        titleList: { fr: 'Articles', en: 'Items', ar: 'المواد' },
        titleForm: { fr: 'Fiche article', en: 'Item card', ar: 'بطاقة مادة' },
        breadcrumb: ['Articless','aa'], 
        tabs: [
            { id: 1, title: { fr: 'Général', en: 'General', ar: 'عام' }, open: true }
        ],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description2', label: { fr: 'Description 2', en: 'Description 2', ar: 'الوصف 2' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'baseUnitOfMeasure', label: { fr: 'Unité de base', en: 'Base Unit of Measure', ar: 'وحدة القياس الأساسية' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'UnitOfMeasure', tab: 1 },
            { field: 'type', label: { fr: 'Type', en: 'Type', ar: 'النوع' }, showList: true, showCard: true, type: 'Enum', tab: 1 },
            { field: 'inventoryPostingGroup', label: { fr: 'Groupe compta stock', en: 'Inventory Posting Group', ar: 'مجموعة محاسبة المخزون' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'InventoryPostingGroup', tab: 1 },
            { field: 'itemDiscountGroup', label: { fr: 'Groupe remise article', en: 'Item Discount Group', ar: 'مجموعة تخفيض المادة' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'ItemDiscountGroup', tab: 1 },
            { field: 'allowInvoiceDisc', label: { fr: 'Autoriser remise facture', en: 'Allow Invoice Discount', ar: 'السماح بخصم الفاتورة' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'unitPrice', label: { fr: 'Prix unitaire', en: 'Unit Price', ar: 'سعر الوحدة' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'priceProfitCalculation', label: { fr: 'Méthode calcul prix/bénéfice', en: 'Price/Profit Calculation', ar: 'طريقة حساب السعر/الربح' }, showList: true, showCard: true, type: 'Enum', tab: 1 },
            { field: 'profitPercent', label: { fr: '% de bénéfice', en: 'Profit %', ar: 'نسبة الربح' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'costingMethod', label: { fr: 'Méthode de calcul du coût', en: 'Costing Method', ar: 'طريقة حساب التكلفة' }, showList: true, showCard: true, type: 'Enum', options: window.enums.StockEvaluationMode, tab: 1 },
            { field: 'unitCost', label: { fr: 'Coût unitaire', en: 'Unit Cost', ar: 'تكلفة الوحدة' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'standardCost', label: { fr: 'Coût standard', en: 'Standard Cost', ar: 'التكلفة القياسية' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'lastDirectCost', label: { fr: 'Dernier coût direct', en: 'Last Direct Cost', ar: 'آخر تكلفة مباشرة' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'directNetUnitCost', label: { fr: 'Coût net direct unitaire', en: 'Direct Net Unit Cost', ar: 'التكلفة الصافية المباشرة للوحدة' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'indirectCostPercent', label: { fr: '% coût indirect', en: 'Indirect Cost %', ar: 'نسبة التكلفة غير المباشرة' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'costIsAdjusted', label: { fr: 'Coût ajusté', en: 'Cost is Adjusted', ar: 'تم تعديل التكلفة' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'vendorNo', label: { fr: 'N° fournisseur', en: 'Vendor No.', ar: 'رقم المورد' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'Vendor', tab: 1 },
            { field: 'vendorName', label: { fr: 'Nom fournisseur', en: 'Vendor Name', ar: 'اسم المورد' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'vendorItemNo', label: { fr: 'N° article fournisseur', en: 'Vendor Item No.', ar: 'رقم المادة لدى المورد' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'maximumInventory', label: { fr: 'Stock maximum', en: 'Maximum Inventory', ar: 'المخزون الأقصى' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'reorderQuantity', label: { fr: 'Qté de réapprovisionnement', en: 'Reorder Quantity', ar: 'كمية إعادة الطلب' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'grossWeight', label: { fr: 'Poids brut', en: 'Gross Weight', ar: 'الوزن الإجمالي' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'netWeight', label: { fr: 'Poids net', en: 'Net Weight', ar: 'الوزن الصافي' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'unitsPerParcel', label: { fr: 'Unités par colis', en: 'Units per Parcel', ar: 'عدد الوحدات في الطرد' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'unitVolume', label: { fr: 'Volume unitaire', en: 'Unit Volume', ar: 'الحجم لكل وحدة' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'blocked', label: { fr: 'Bloqué', en: 'Blocked', ar: 'محظور' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'blockReason', label: { fr: 'Raison de blocage', en: 'Block Reason', ar: 'سبب الحظر' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'dateFilter', label: { fr: 'Filtre date', en: 'Date Filter', ar: 'تصفية حسب التاريخ' }, showList: true, showCard: true, type: 'Date', tab: 1 },
            { field: 'locationFilter', label: { fr: 'Filtre emplacement', en: 'Location Filter', ar: 'تصفية حسب الموقع' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'inventory', label: { fr: 'Inventaire', en: 'Inventory', ar: 'المخزون' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'priceIncludesVAT', label: { fr: 'Prix TTC', en: 'Price Includes VAT', ar: 'السعر شامل الضريبة' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'genProdPostingGroup', label: { fr: 'Groupe compta prod.', en: 'Gen. Prod. Posting Group', ar: 'مجموعة محاسبة الإنتاج' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'GeneralProductPostingGroup', tab: 1 },
            { field: 'picture', label: { fr: 'Image', en: 'Picture', ar: 'الصورة' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'noSeries', label: { fr: 'N° série', en: 'No. Series', ar: 'رقم السلسلة' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'SeriesHeader', tab: 1 },
            { field: 'vatProdPostingGroup', label: { fr: 'Groupe TVA produit', en: 'VAT Prod. Posting Group', ar: 'مجموعة ضريبة المنتج' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'VatProductPostingGroup', tab: 1 },
            { field: 'globalDimension1Code', label: { fr: 'Dimension globale 1', en: 'Global Dimension 1 Code', ar: 'البعد العالمي 1' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'globalDimension2Code', label: { fr: 'Dimension globale 2', en: 'Global Dimension 2 Code', ar: 'البعد العالمي 2' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'stockoutWarning', label: { fr: 'Alerte rupture', en: 'Stockout Warning', ar: 'تنبيه نفاذ المخزون' }, showList: true, showCard: true, type: 'Enum', tab: 1 },
            { field: 'preventNegativeInventory', label: { fr: 'Empêcher stock négatif', en: 'Prevent Negative Inventory', ar: 'منع المخزون السلبي' }, showList: true, showCard: true, type: 'Enum', tab: 1 },
            { field: 'replenishmentSystem', label: { fr: 'Système de réappro.', en: 'Replenishment System', ar: 'نظام إعادة التوريد' }, showList: true, showCard: true, type: 'Enum', tab: 1 },
            { field: 'salesUnitOfMeasure', label: { fr: 'Unité de vente', en: 'Sales Unit of Measure', ar: 'وحدة البيع' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'UnitOfMeasure', tab: 1 },
            { field: 'purchUnitOfMeasure', label: { fr: 'Unité d’achat', en: 'Purchase Unit of Measure', ar: 'وحدة الشراء' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'UnitOfMeasure', tab: 1 },
            { field: 'itemTracking', label: { fr: 'Suivi article', en: 'Item Tracking', ar: 'تتبع المادة' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'ItemTrackingCode', tab: 1 },
            { field: 'lotNos', label: { fr: 'Lots', en: 'Lot Nos.', ar: 'أرقام الدُفعات' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'expirationCalculation', label: { fr: 'Calcul expiration', en: 'Expiration Calculation', ar: 'حساب تاريخ الانتهاء' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'submittedToFODEC', label: { fr: 'Déclaré FODEC', en: 'Submitted to FODEC', ar: 'مصرح به إلى FODEC' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'submittedToIRPP', label: { fr: 'Déclaré IRPP', en: 'Submitted to IRPP', ar: 'مصرح به إلى IRPP' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'submittedToTL', label: { fr: 'Déclaré TL', en: 'Submitted to TL', ar: 'مصرح به إلى TL' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'taxLowPercent', label: { fr: '% TVA réduite', en: 'Low Tax Percent', ar: 'نسبة الضريبة المنخفضة' }, showList: true, showCard: true, type: 'Number', tab: 1 },
            { field: 'family', label: { fr: 'Famille', en: 'Family', ar: 'العائلة' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'ItemFamily', tab: 1 },
            { field: 'subfamily', label: { fr: 'Sous-famille', en: 'Subfamily', ar: 'العائلة الفرعية' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'ItemSubFamily', tab: 1 },
            { field: 'dlc', label: { fr: 'DLC', en: 'Use By Date (DLC)', ar: 'تاريخ انتهاء الصلاحية' }, showList: true, showCard: true, type: 'Date', tab: 1 },
            { field: 'matrice', label: { fr: 'Matrice', en: 'Matrix', ar: 'المصفوفة' }, showList: true, showCard: true, type: 'String', tab: 1 },
        ]
    }
    ,
    GeneralLedgerAccount: {
        apiURI: 'general_ledger_account',
        titleList: { fr: 'Comptes Grand Livre', en: 'General Ledger Accounts', ar: 'حسابات دفتر الأستاذ' },
        titleForm: { fr: 'Fiche Compte Grand Livre', en: 'General Ledger Account Card', ar: 'بطاقة حساب دفتر الأستاذ' },
        breadcrumb: ['Configuration'],
        tabs: [
            { id: 1, title: { fr: 'Général', en: 'General', ar: 'عام' }, open: true },
            { id: 2, title: { fr: 'Comptabilité', en: 'Accounting', ar: 'المحاسبة' }, open: false }
        ],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'name', label: { fr: 'Nom', en: 'Name', ar: 'الاسم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'accountType', label: { fr: 'Type compte', en: 'Account Type', ar: 'نوع الحساب' }, showList: true, showCard: true, type: 'Enum', options: window.enums.GLAccountType, tab: 1 },
            { field: 'mainAxisCode1', label: { fr: 'Code axe principal 1', en: 'Main Axis Code 1', ar: 'رمز المحور الرئيسي 1' }, showList: false, showCard: true, type: 'String', tab: 1 },
            { field: 'mainAxisCode2', label: { fr: 'Code axe principal 2', en: 'Main Axis Code 2', ar: 'رمز المحور الرئيسي 2' }, showList: false, showCard: true, type: 'String', tab: 1 },
            { field: 'accountCategory', label: { fr: 'Catégorie du compte', en: 'Account Category', ar: 'فئة الحساب' }, showList: true, showCard: true, type: 'Enum', options: window.enums.GLAccountCategory, tab: 1 },
            { field: 'managementOrBalance', label: { fr: 'Gestion/Bilan', en: 'Management/Balance', ar: 'إدارة/ميزان' }, showList: false, showCard: true, type: 'Enum', options: window.enums.GLManagementOrBalance, tab: 1 },
            { field: 'debitOrCredit', label: { fr: 'Débit/Crédit', en: 'Debit/Credit', ar: 'مدين/دائن' }, showList: false, showCard: true, type: 'Enum', options: window.enums.GLDebitOrCredit, tab: 1 },
            { field: 'blocked', label: { fr: 'Bloqué', en: 'Blocked', ar: 'محظور' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'directImputation', label: { fr: 'Imputation directe', en: 'Direct Imputation', ar: 'إسناد مباشر' }, showList: false, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'totalization', label: { fr: 'Totalisation', en: 'Totalization', ar: 'التجميع' }, showList: false, showCard: true, type: 'String', tab: 1 },
            { field: 'genBusinessPostingGroup', label: { fr: 'Groupe compta. Marché', en: 'Gen. Business Posting Group', ar: 'مجموعة محاسبة السوق' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'GeneralBusinessPostingGroup', tab: 2 },
            { field: 'genProductPostingGroup', label: { fr: 'Groupe compta. Produit', en: 'Gen. Product Posting Group', ar: 'مجموعة محاسبة المنتج' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'GeneralProductPostingGroup', tab: 2 },
            ...auditFields
        ]
    },
    ItemFamily: {
        apiURI: 'item_family',
        titleList: { fr: 'Famille d\'articles', en: 'Item Family', ar: 'عائلة المواد' },
        titleForm: { fr: 'Fiche famille d\'article', en: 'Item Family Card', ar: 'بطاقة عائلة مادة' },
        breadcrumb: ['Articles'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 }
        ]
    }
    ,
    ItemDiscountGroup: {
        apiURI: 'item_discount_group',
        titleList: { fr: 'Groupes Remises Article', en: 'Item Discount Groups', ar: 'مجموعات تخفيض المواد' },
        titleForm: { fr: 'Fiche Groupe Remise Article', en: 'Item Discount Group Card', ar: 'بطاقة مجموعة تخفيض المادة' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 }
        ]
    }
    ,
    ItemSubFamily: {
        apiURI: 'item_sub_family',
        titleList: { fr: 'Sous-famille d\'articles', en: 'Item Subfamily', ar: 'العائلة الفرعية للمواد' },
        titleForm: { fr: 'Fiche sous-famille d\'article', en: 'Item Subfamily Card', ar: 'بطاقة العائلة الفرعية للمادة' },
        breadcrumb: ['Articles'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'family', label: { fr: 'Famille', en: 'Family', ar: 'العائلة' }, showList: true, showCard: true, type: 'Lookup', lookupEntity: 'ItemFamily', tab: 1 }
        ]
    }
    ,
    ItemTrackingCode: {
        apiURI: 'item_tracking_code',
        titleList: { fr: 'Code de suivi de l\'article', en: 'Item Tracking Code', ar: 'كود تتبع المادة' },
        titleForm: { fr: 'Fiche code de suivi', en: 'Tracking Code Card', ar: 'بطاقة كود التتبع' },
        breadcrumb: ['Articles'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'strictExpirationPosting', label: { fr: 'Date expiration stricte', en: 'Strict Expiration Posting', ar: 'تاريخ انتهاء الصلاحية الصارم' }, showList: true, showCard: true, type: 'Boolean', tab: 1 }
        ]
    },
    Location: {
    apiURI: 'location',
    titleList: { fr: 'Liste des Magasins', en: 'Locations', ar: 'قائمة المخازن' },
    titleForm: { fr: 'Fiche Magasin', en: 'Location Card', ar: 'بطاقة المخزن' },
    breadcrumb: ['Configuration'],
    tabs: [
        { id: 1, title: { fr: 'Informations générales', en: 'General Information', ar: 'معلومات عامة' }, open: true }
    ],
    fields: [
        { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'رقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
        { field: 'name', label: { fr: 'Nom', en: 'Name', ar: 'الاسم' }, showList: true, showCard: true, type: 'String', tab: 1 },
        { field: 'address', label: { fr: 'Adresse', en: 'Address', ar: 'العنوان' }, showList: false, showCard: true, type: 'String', tab: 1 },
        { field: 'city', label: { fr: 'Ville', en: 'City', ar: 'المدينة' }, showList: false, showCard: true, type: 'String', tab: 1 },
        { field: 'phoneNo', label: { fr: 'N° téléphone', en: 'Phone No.', ar: 'رقم الهاتف' }, showList: false, showCard: true, type: 'String', tab: 1 },
        { field: 'contact', label: { fr: 'Contact', en: 'Contact', ar: 'جهة الاتصال' }, showList: false, showCard: true, type: 'String', tab: 1 },
        { field: 'postalCode', label: { fr: 'Code postal', en: 'Postal Code', ar: 'الرمز البريدي' }, showList: false, showCard: true, type: 'String', tab: 1 },
        { field: 'email', label: { fr: 'Adresse e-mail', en: 'Email', ar: 'البريد الإلكتروني' }, showList: false, showCard: true, type: 'String', tab: 1 },
        { field: 'homePage', label: { fr: 'Page d\'accueil', en: 'Home Page', ar: 'الصفحة الرئيسية' }, showList: false, showCard: true, type: 'String', tab: 1 },
        { field: 'useAsInTransit', label: { fr: 'Magasin de transit', en: 'Use as In-Transit', ar: 'مخزن عبور' }, showList: false, showCard: true, type: 'Boolean', tab: 1 },
        { field: 'inventory', label: { fr: 'Inventaire', en: 'Inventory', ar: 'المخزون' }, showList: false, showCard: true, type: 'Number', tab: 1 },
        ...auditFields
    ]
}
,
    SeriesHeader: {
        apiURI: 'series_header',
        titleList: { fr: 'Liste Des Souches', en: 'Series Headers', ar: 'قوائم السلاسل' },
        titleForm: { fr: 'Fiche Souche', en: 'Series Header Card', ar: 'بطاقة قائمة السلسلة' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'no', label: { fr: 'N°', en: 'No.', ar: 'الرقم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'description', label: { fr: 'Description', en: 'Description', ar: 'الوصف' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'defaultNo', label: { fr: 'N° par défaut', en: 'Default No.', ar: 'الرقم الافتراضي' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'manualNo', label: { fr: 'N° manuels', en: 'Manual No.', ar: 'الأرقام اليدوية' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'chronologicalOrder', label: { fr: 'Ordre chronologique', en: 'Chronological Order', ar: 'الترتيب الزمني' }, showList: true, showCard: true, type: 'Boolean', tab: 1 },
            { field: 'type', label: { fr: 'Type', en: 'Type', ar: 'النوع' }, showList: true, showCard: true, type: 'Enum', options: window.enums.SeriesHeaderType, tab: 1 }
        ]
    },
    SeriesLine: {
        apiURI: 'series_line',
        titleList: { fr: 'Lignes De Souche', en: 'Series Lines', ar: 'خطوط السلاسل' },
        titleForm: { fr: 'Fiche Ligne De Souche', en: 'Series Line Card', ar: 'بطاقة خط السلسلة' },
        breadcrumb: ['Configuration'],
        fields: [
            { field: 'documentNo', label: { fr: 'Code souche', en: 'Document No.', ar: 'رقم المستند' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'startDate', label: { fr: 'Date début', en: 'Start Date', ar: 'تاريخ البدء' }, showList: true, showCard: true, type: 'Date', tab: 1 },
            { field: 'startNo', label: { fr: 'N° début', en: 'Start No.', ar: 'رقم البدء' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'endNo', label: { fr: 'N° fin', en: 'End No.', ar: 'رقم الانتهاء' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'lastNoUsed', label: { fr: 'Dernier n° utilisé', en: 'Last No. Used', ar: 'آخر رقم مستخدم' }, showList: true, showCard: true, type: 'String', tab: 1 },
            { field: 'lastDateUsed', label: { fr: 'Dernière date utilisée', en: 'Last Date Used', ar: 'آخر تاريخ مستخدم' }, showList: true, showCard: true, type: 'Date', tab: 1 }
        ]
    }
 
};
