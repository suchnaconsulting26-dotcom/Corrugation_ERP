// BoxMaster ERP - Complete Corrugated Box Manufacturing Management System

class BoxMasterERP {
    constructor() {
        this.data = {
            products: [],
            suppliers: [],
            customers: [],
            purchaseOrders: [],
            salesOrders: [],
            stockMovements: []
        };
        
        this.charts = {};
        this.sortState = {};
        this.init();
    }

    init() {
        this.loadData();
        this.initEventListeners();
        this.showSection('dashboard');
        this.updateDashboard();
        this.updateLastSync();
    }

    // Persistence helpers for inventory total override
    loadInventoryOverrideFromStorage() {
        try {
            const raw = localStorage.getItem('inventoryTotalValueOverride');
            if (raw !== null) {
                const val = parseFloat(raw);
                if (!Number.isNaN(val)) {
                    this.data.inventoryTotalValueOverride = val;
                } else {
                    this.data.inventoryTotalValueOverride = null;
                }
            }
        } catch (e) {
            // ignore storage errors
            this.data.inventoryTotalValueOverride = null;
        }
    }

    saveInventoryOverrideToStorage(value) {
        try {
            if (value === null || value === undefined) {
                localStorage.removeItem('inventoryTotalValueOverride');
            } else {
                localStorage.setItem('inventoryTotalValueOverride', String(value));
            }
        } catch (e) {
            // ignore storage errors
        }
    }

    // Save all data to localStorage
    saveDataToStorage() {
        try {
            localStorage.setItem('boxmaster-data', JSON.stringify(this.data));
        } catch (e) {
            console.warn('Failed to save data to localStorage:', e);
        }
    }

    // Load data from localStorage or initialize with demo data
    loadData() {
        const savedData = localStorage.getItem('boxmaster-data');
        if (savedData) {
            try {
                this.data = JSON.parse(savedData);
            } catch (e) {
                console.warn('Failed to load saved data, using demo data');
                this.loadDemoData();
            }
        } else {
            this.loadDemoData();
        }
        // Load persisted override from localStorage (if any)
        this.loadInventoryOverrideFromStorage();
    }

    // Load comprehensive demo data
    loadDemoData() {
        this.data = {
            products: [
                { id: "P001", sku: "REEL-45051", name: "NATURAL Reel 32", boxStyle: "NATURAL", dimensions: "32", fluteType: "22", gsm: 120, color: "Natural", unitPrice: 15.00, costPrice: 12.00, supplier: "S001", minStock: 100, currentStock: 382, location: "A1", lastUpdated: "07-09-2025" },
                { id: "P002", sku: "REEL-51188", name: "NATURAL Reel 36", boxStyle: "NATURAL", dimensions: "36", fluteType: "22", gsm: 120, color: "Natural", unitPrice: 15.50, costPrice: 12.50, supplier: "S001", minStock: 100, currentStock: 422, location: "A1", lastUpdated: "07-09-2025" },
                { id: "P003", sku: "REEL-51194", name: "NATURAL Reel 42", boxStyle: "NATURAL", dimensions: "42", fluteType: "22", gsm: 120, color: "Natural", unitPrice: 16.00, costPrice: 13.00, supplier: "S001", minStock: 100, currentStock: 503, location: "A1", lastUpdated: "07-09-2025" },
                { id: "P004", sku: "REEL-51224", name: "NATURAL Reel 42", boxStyle: "NATURAL", dimensions: "42", fluteType: "22", gsm: 120, color: "Natural", unitPrice: 16.00, costPrice: 13.00, supplier: "S001", minStock: 100, currentStock: 520, location: "A1", lastUpdated: "07-09-2025" },
                { id: "P005", sku: "REEL-45177", name: "NATURAL Reel 52", boxStyle: "NATURAL", dimensions: "52", fluteType: "22", gsm: 120, color: "Natural", unitPrice: 18.00, costPrice: 14.50, supplier: "S001", minStock: 100, currentStock: 608, location: "A1", lastUpdated: "07-09-2025" },
                { id: "P006", sku: "REEL-45156", name: "NATURAL Reel 56", boxStyle: "NATURAL", dimensions: "56", fluteType: "22", gsm: 120, color: "Natural", unitPrice: 19.00, costPrice: 15.50, supplier: "S001", minStock: 100, currentStock: 679, location: "A1", lastUpdated: "07-09-2025" },
                { id: "P007", sku: "REEL-81119", name: "GOLDEN Reel 38", boxStyle: "GOLDEN", dimensions: "38", fluteType: "24", gsm: 180, color: "Golden", unitPrice: 40.00, costPrice: 32.00, supplier: "S002", minStock: 50, currentStock: 440, location: "A2", lastUpdated: "13-09-2025" },
                { id: "P008", sku: "REEL-81066", name: "GOLDEN Reel 46", boxStyle: "GOLDEN", dimensions: "46", fluteType: "24", gsm: 180, color: "Golden", unitPrice: 42.00, costPrice: 33.50, supplier: "S002", minStock: 50, currentStock: 529, location: "A2", lastUpdated: "13-09-2025" },
                { id: "P009", sku: "REEL-81064", name: "GOLDEN Reel 50", boxStyle: "GOLDEN", dimensions: "50", fluteType: "24", gsm: 180, color: "Golden", unitPrice: 44.00, costPrice: 35.00, supplier: "S002", minStock: 50, currentStock: 601, location: "A2", lastUpdated: "13-09-2025" },
                { id: "P010", sku: "REEL-05943", name: "NATURAL Reel 38", boxStyle: "NATURAL", dimensions: "38", fluteType: "16", gsm: 100, color: "Natural", unitPrice: 12.00, costPrice: 9.50, supplier: "S003", minStock: 80, currentStock: 434, location: "B1", lastUpdated: "13-09-2025" },
                { id: "P011", sku: "REEL-05848", name: "NATURAL Reel 38", boxStyle: "NATURAL", dimensions: "38", fluteType: "16", gsm: 100, color: "Natural", unitPrice: 12.00, costPrice: 9.50, supplier: "S003", minStock: 80, currentStock: 436, location: "B1", lastUpdated: "13-09-2025" },
                { id: "P012", sku: "REEL-05946", name: "NATURAL Reel 38", boxStyle: "NATURAL", dimensions: "38", fluteType: "16", gsm: 100, color: "Natural", unitPrice: 12.00, costPrice: 9.50, supplier: "S003", minStock: 80, currentStock: 440, location: "B1", lastUpdated: "13-09-2025" },
                { id: "P013", sku: "REEL-05940", name: "NATURAL Reel 38", boxStyle: "NATURAL", dimensions: "38", fluteType: "16", gsm: 100, color: "Natural", unitPrice: 12.00, costPrice: 9.50, supplier: "S003", minStock: 80, currentStock: 433, location: "B1", lastUpdated: "13-09-2025" },
                { id: "P014", sku: "REEL-005833", name: "NATURAL Reel 28", boxStyle: "NATURAL", dimensions: "28", fluteType: "16", gsm: 100, color: "Natural", unitPrice: 10.00, costPrice: 8.00, supplier: "S004", minStock: 60, currentStock: 319, location: "C1", lastUpdated: "28-09-2025" },
                { id: "P015", sku: "REEL-005837", name: "NATURAL Reel 28", boxStyle: "NATURAL", dimensions: "28", fluteType: "16", gsm: 100, color: "Natural", unitPrice: 10.00, costPrice: 8.00, supplier: "S004", minStock: 60, currentStock: 316, location: "C1", lastUpdated: "28-09-2025" },
                { id: "P016", sku: "REEL-005821", name: "NATURAL Reel 28", boxStyle: "NATURAL", dimensions: "28", fluteType: "16", gsm: 100, color: "Natural", unitPrice: 10.00, costPrice: 8.00, supplier: "S004", minStock: 60, currentStock: 353, location: "C1", lastUpdated: "28-09-2025" },
                { id: "P017", sku: "REEL-005829", name: "NATURAL Reel 28", boxStyle: "NATURAL", dimensions: "28", fluteType: "16", gsm: 100, color: "Natural", unitPrice: 10.00, costPrice: 8.00, supplier: "S004", minStock: 60, currentStock: 322, location: "C1", lastUpdated: "28-09-2025" },
                { id: "P018", sku: "REEL-005817", name: "NATURAL Reel 28", boxStyle: "NATURAL", dimensions: "28", fluteType: "16", gsm: 100, color: "Natural", unitPrice: 10.00, costPrice: 8.00, supplier: "S004", minStock: 60, currentStock: 317, location: "C1", lastUpdated: "28-09-2025" }
            ],
            suppliers: [
                {
                    id: "S001", name: "Prime Paper Mills Ltd", contact: "Mr. Rajesh Kumar", phone: "+91-9876543210", email: "rajesh@primepaper.com", address: "Industrial Area, Phase-1, Chandigarh", gst: "07AACP1234N1Z5", paymentTerms: "30 Days"
                },
                {
                    id: "S002", name: "Eco Board Industries", contact: "Ms. Priya Sharma", phone: "+91-9876543211", email: "priya@ecoboard.com", address: "Sector 25, Industrial Area, Gurgaon", gst: "06BBCP5678M1Y8", paymentTerms: "45 Days"
                },
                {
                    id: "S003", name: "Green Pack Solutions", contact: "Mr. Amit Verma", phone: "+91-9876543212", email: "amit@greenpack.com", address: "Plot 15, MIDC, Aurangabad", gst: "27CCCP9012P1X2", paymentTerms: "30 Days"
                },
                {
                    id: "S004", name: "Karnataka Corrugators", contact: "Ms. Sunita Rao", phone: "+91-9876543213", email: "sunita@karnatakabox.com", address: "Bommasandra Industrial Area, Bangalore", gst: "29DDCP3456Q1W5", paymentTerms: "21 Days"
                },
                {
                    id: "S005", name: "Western Board Mills", contact: "Mr. Sanjay Patel", phone: "+91-9876543214", email: "sanjay@westernboard.com", address: "GIDC Estate, Vapi, Gujarat", gst: "24EECP7890R1E8", paymentTerms: "30 Days"
                },
                {
                    id: "S006", name: "Tamil Pack Industries", contact: "Ms. Lakshmi Krishnan", phone: "+91-9876543215", email: "lakshmi@tamilpack.com", address: "SIPCOT Industrial Complex, Chennai", gst: "33FFCP2345S1T1", paymentTerms: "45 Days"
                },
                {
                    id: "S007", name: "North India Papers", contact: "Mr. Harpreet Singh", phone: "+91-9876543216", email: "harpreet@northpaper.com", address: "Industrial Area, Ludhiana, Punjab", gst: "03GGCP6789U1I4", paymentTerms: "30 Days"
                },
                {
                    id: "S008", name: "Recycled Box Co.", contact: "Ms. Neha Agarwal", phone: "+91-9876543217", email: "neha@recycledbox.com", address: "Sector 18, Noida, UP", gst: "09HHCP0123V1O7", paymentTerms: "15 Days"
                }
            ],
            customers: [
                {
                    id: "C001", name: "ABC Electronics Pvt Ltd", contact: "Mr. Suresh Patel", phone: "+91-9876543220", email: "suresh@abcelectronics.com", address: "Electronic City, Bangalore", gst: "29AABCA1234B1Z5", creditLimit: 500000, paymentTerms: "30 Days"
                },
                {
                    id: "C002", name: "Fresh Foods Ltd", contact: "Ms. Anita Singh", phone: "+91-9876543221", email: "anita@freshfoods.com", address: "Food Park, Pune", gst: "27BBCFA5678C1Y8", creditLimit: 300000, paymentTerms: "15 Days"
                },
                {
                    id: "C003", name: "Metro Retail Chain", contact: "Mr. Vikram Malhotra", phone: "+91-9876543222", email: "vikram@metroretail.com", address: "Central Mall, New Delhi", gst: "07CCMRA9012D1X2", creditLimit: 750000, paymentTerms: "45 Days"
                },
                {
                    id: "C004", name: "Pharma Plus Industries", contact: "Dr. Kavitha Reddy", phone: "+91-9876543223", email: "kavitha@pharmaplus.com", address: "Genome Valley, Hyderabad", gst: "36DDPPA3456E1W5", creditLimit: 400000, paymentTerms: "30 Days"
                },
                {
                    id: "C005", name: "Fashion Forward Exports", contact: "Ms. Meera Sharma", phone: "+91-9876543224", email: "meera@fashionforward.com", address: "Export Promotion Park, Chennai", gst: "33EEFFA7890F1E8", creditLimit: 600000, paymentTerms: "60 Days"
                },
                {
                    id: "C006", name: "Home Appliances Co.", contact: "Mr. Ravi Kumar", phone: "+91-9876543225", email: "ravi@homeappliances.com", address: "Industrial Estate, Coimbatore", gst: "33FFHAA2345G1T1", creditLimit: 350000, paymentTerms: "30 Days"
                },
                {
                    id: "C007", name: "Book Publishers United", contact: "Mr. Ashok Gupta", phone: "+91-9876543226", email: "ashok@bookpublishers.com", address: "Publishing House, Mumbai", gst: "27GGBPA6789H1I4", creditLimit: 250000, paymentTerms: "45 Days"
                },
                {
                    id: "C008", name: "Auto Parts Manufacturing", contact: "Ms. Shalini Verma", phone: "+91-9876543227", email: "shalini@autoparts.com", address: "Auto Cluster, Gurgaon", gst: "06HHAPM0123I1O7", creditLimit: 800000, paymentTerms: "30 Days"
                },
                {
                    id: "C009", name: "Organic Foods Direct", contact: "Mr. Pradeep Joshi", phone: "+91-9876543228", email: "pradeep@organicfoods.com", address: "Agri Export Zone, Nashik", gst: "27IIOFD4567J1P1", creditLimit: 200000, paymentTerms: "21 Days"
                },
                {
                    id: "C010", name: "Tech Gadgets Store", contact: "Ms. Pooja Arun", phone: "+91-9876543229", email: "pooja@techgadgets.com", address: "IT Park, Kochi", gst: "32JJTGS8901K1Q4", creditLimit: 450000, paymentTerms: "30 Days"
                }
            ],
            purchaseOrders: [
                {
                    id: "PO001", poNumber: "PO-2024-001", supplier: "S001", date: "2024-10-01", deliveryDate: "2024-10-05", status: "Received", items: [
                        {productId: "P001", quantity: 1000, unitPrice: 12.00},
                        {productId: "P002", quantity: 500, unitPrice: 22.50}
                    ], subtotal: 23250, gst: 4185, totalAmount: 27435
                },
                {
                    id: "PO002", poNumber: "PO-2024-002", supplier: "S002", date: "2024-10-03", deliveryDate: "2024-10-10", status: "Pending", items: [
                        {productId: "P003", quantity: 300, unitPrice: 25.80},
                        {productId: "P007", quantity: 600, unitPrice: 14.50}
                    ], subtotal: 16440, gst: 2959.2, totalAmount: 19399.2
                },
                {
                    id: "PO003", poNumber: "PO-2024-003", supplier: "S003", date: "2024-10-04", deliveryDate: "2024-10-08", status: "Partial", items: [
                        {productId: "P005", quantity: 400, unitPrice: 18.00},
                        {productId: "P010", quantity: 150, unitPrice: 22.50}
                    ], subtotal: 10575, gst: 1903.5, totalAmount: 12478.5
                },
                {
                    id: "PO004", poNumber: "PO-2024-004", supplier: "S001", date: "2024-10-06", deliveryDate: "2024-10-12", status: "Pending", items: [
                        {productId: "P004", quantity: 200, unitPrice: 35.00},
                        {productId: "P006", quantity: 100, unitPrice: 50.00}
                    ], subtotal: 12000, gst: 2160, totalAmount: 14160
                },
                {
                    id: "PO005", poNumber: "PO-2024-005", supplier: "S002", date: "2024-09-28", deliveryDate: "2024-10-02", status: "Received", items: [
                        {productId: "P007", quantity: 800, unitPrice: 14.50},
                        {productId: "P009", quantity: 1200, unitPrice: 6.50}
                    ], subtotal: 19400, gst: 3492, totalAmount: 22892
                }
            ],
            salesOrders: [
                {
                    id: "SO001", soNumber: "SO-2024-001", customer: "C001", date: "2024-10-02", deliveryDate: "2024-10-06", status: "Delivered", items: [
                        {productId: "P001", quantity: 200, unitPrice: 15.50},
                        {productId: "P003", quantity: 100, unitPrice: 32.25}
                    ], subtotal: 6325, discount: 315.25, gst: 1081.76, totalAmount: 7091.51
                },
                {
                    id: "SO002", soNumber: "SO-2024-002", customer: "C002", date: "2024-10-03", deliveryDate: "2024-10-09", status: "Processing", items: [
                        {productId: "P007", quantity: 150, unitPrice: 18.25},
                        {productId: "P009", quantity: 300, unitPrice: 8.75}
                    ], subtotal: 5362.5, discount: 0, gst: 965.25, totalAmount: 6327.75
                },
                {
                    id: "SO003", soNumber: "SO-2024-003", customer: "C003", date: "2024-10-04", deliveryDate: "2024-10-08", status: "Shipped", items: [
                        {productId: "P002", quantity: 100, unitPrice: 28.75},
                        {productId: "P004", quantity: 80, unitPrice: 45.00}
                    ], subtotal: 6475, discount: 323.75, gst: 1107.23, totalAmount: 7258.48
                },
                {
                    id: "SO004", soNumber: "SO-2024-004", customer: "C004", date: "2024-10-05", deliveryDate: "2024-10-07", status: "Delivered", items: [
                        {productId: "P008", quantity: 120, unitPrice: 38.50},
                        {productId: "P012", quantity: 200, unitPrice: 24.75}
                    ], subtotal: 9570, discount: 478.5, gst: 1636.47, totalAmount: 10727.97
                },
                {
                    id: "SO005", soNumber: "SO-2024-005", customer: "C005", date: "2024-10-06", deliveryDate: "2024-10-11", status: "Processing", items: [
                        {productId: "P014", quantity: 250, unitPrice: 21.25},
                        {productId: "P015", quantity: 400, unitPrice: 12.50}
                    ], subtotal: 10312.5, discount: 515.63, gst: 1763.44, totalAmount: 11560.31
                },
                {
                    id: "SO006", soNumber: "SO-2024-006", customer: "C008", date: "2024-09-25", deliveryDate: "2024-09-30", status: "Delivered", items: [
                        {productId: "P013", quantity: 75, unitPrice: 58.00},
                        {productId: "P018", quantity: 150, unitPrice: 48.75}
                    ], subtotal: 11662.5, discount: 583.13, gst: 1994.24, totalAmount: 13073.61
                }
            ],
            stockMovements: [
                {id: "SM001", date: "2024-10-01", type: "Purchase", productId: "P001", quantity: 1000, reference: "PO-2024-001", notes: "Received from Prime Paper Mills"},
                {id: "SM002", date: "2024-10-02", type: "Sale", productId: "P001", quantity: -200, reference: "SO-2024-001", notes: "Sold to ABC Electronics"},
                {id: "SM003", date: "2024-10-03", type: "Adjustment", productId: "P011", quantity: -175, reference: "ADJ-001", notes: "Damaged stock write-off"},
                {id: "SM004", date: "2024-10-04", type: "Sale", productId: "P002", quantity: -100, reference: "SO-2024-003", notes: "Sold to Metro Retail Chain"},
                {id: "SM005", date: "2024-09-28", type: "Purchase", productId: "P007", quantity: 800, reference: "PO-2024-005", notes: "Received from Eco Board Industries"},
                {id: "SM006", date: "2024-09-25", type: "Sale", productId: "P013", quantity: -75, reference: "SO-2024-006", notes: "Sold to Auto Parts Manufacturing"}
            ]
            ,
            // optional manual override for total inventory value
            inventoryTotalValueOverride: null
        };
    }

    // Event Listeners
    initEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.dataset.section;
                this.showSection(section);
            });
        });

        // Search functionality
        this.initSearchFilters();
        
        // Modal controls
        this.initModalControls();

        // Form submissions
        this.initFormSubmissions();

        // Backup/Restore
        document.getElementById('backupData').addEventListener('click', () => this.backupData());
        document.getElementById('restoreData').addEventListener('click', () => this.restoreData());

        // Refresh dashboard
        document.getElementById('refreshDashboard')?.addEventListener('click', () => {
            this.updateDashboard();
            this.showAlert('Dashboard refreshed successfully!', 'success');
        });

        // Export inventory
        document.getElementById('exportInventory')?.addEventListener('click', () => this.exportInventory());

        // Add new item button (inventory section)
        document.getElementById('addInventoryBtn')?.addEventListener('click', () => this.openAddInventoryModal());



        // Clear override button (in stock modal)
        document.getElementById('clearOverrideBtn')?.addEventListener('click', () => this.clearInventoryOverride());

        // Quick actions
        document.getElementById('quickOrder')?.addEventListener('click', () => this.openSalesModal());
        document.getElementById('generateReorderBtn')?.addEventListener('click', () => this.generateReorderReport());
        document.getElementById('manageSuppliers')?.addEventListener('click', () => this.showSuppliersList());
        document.getElementById('manageCustomers')?.addEventListener('click', () => this.showCustomersList());
    }

    initSearchFilters() {
        // Product search and filter
        document.getElementById('productSearch')?.addEventListener('input', (e) => {
            this.filterTable('productsTable', e.target.value, 'products');
        });
        document.getElementById('productFilter')?.addEventListener('change', (e) => {
            this.filterByCategory('productsTable', e.target.value, 'boxStyle');
        });

        // Inventory search and filter
        document.getElementById('inventorySearch')?.addEventListener('input', (e) => {
            this.filterTable('inventoryTable', e.target.value, 'inventory');
        });
        document.getElementById('categoryFilter')?.addEventListener('change', (e) => {
            this.filterByCategoryInventory('inventoryTable', e.target.value);
        });

        // Purchase search and filter
        document.getElementById('purchaseSearch')?.addEventListener('input', (e) => {
            this.filterTable('purchasesTable', e.target.value, 'purchases');
        });
        document.getElementById('purchaseStatusFilter')?.addEventListener('change', (e) => {
            this.filterByStatus('purchasesTable', e.target.value, 'purchases');
        });

        // Sales search and filter
        document.getElementById('salesSearch')?.addEventListener('input', (e) => {
            this.filterTable('salesTable', e.target.value, 'sales');
        });
        document.getElementById('salesStatusFilter')?.addEventListener('change', (e) => {
            this.filterByStatus('salesTable', e.target.value, 'sales');
        });

        // Report period filter
        document.getElementById('reportPeriod')?.addEventListener('change', () => {
            this.loadReports();
        });
    }

    initModalControls() {
        // Product modal
        document.getElementById('addProductBtn')?.addEventListener('click', () => this.openProductModal());
        document.getElementById('closeProductModal')?.addEventListener('click', () => this.closeModal('productModal'));
        document.getElementById('cancelProductModal')?.addEventListener('click', () => this.closeModal('productModal'));

        // Purchase modal
        document.getElementById('addPurchaseBtn')?.addEventListener('click', () => this.openPurchaseModal());
        document.getElementById('closePurchaseModal')?.addEventListener('click', () => this.closeModal('purchaseModal'));
        document.getElementById('cancelPurchaseModal')?.addEventListener('click', () => this.closeModal('purchaseModal'));
        document.getElementById('addPurchaseItem')?.addEventListener('click', () => this.addPurchaseItem());

        // Sales modal
        document.getElementById('addSalesBtn')?.addEventListener('click', () => this.openSalesModal());
        document.getElementById('closeSalesModal')?.addEventListener('click', () => this.closeModal('salesModal'));
        document.getElementById('cancelSalesModal')?.addEventListener('click', () => this.closeModal('salesModal'));
        document.getElementById('addSalesItem')?.addEventListener('click', () => this.addSalesItem());

        // Stock adjustment modal
        document.getElementById('closeStockModal')?.addEventListener('click', () => this.closeModal('stockModal'));
        document.getElementById('cancelStockModal')?.addEventListener('click', () => this.closeModal('stockModal'));

        // Add Inventory Item modal
        document.getElementById('closeAddInventoryModal')?.addEventListener('click', () => this.closeModal('addInventoryModal'));
        document.getElementById('cancelAddInventoryModal')?.addEventListener('click', () => this.closeModal('addInventoryModal'));

    // Inventory edit modal controls
    document.getElementById('closeInventoryEdit')?.addEventListener('click', () => this.closeModal('inventoryEditModal'));
    document.getElementById('cancelInventoryEdit')?.addEventListener('click', () => this.closeModal('inventoryEditModal'));

        // Stock product change
        document.getElementById('stockProduct')?.addEventListener('change', (e) => {
            const product = this.data.products.find(p => p.id === e.target.value);
            document.getElementById('currentStockDisplay').textContent = product ? product.currentStock : '0';
        });

        // Modal click outside to close
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.add('hidden');
            }
        });
    }

    initFormSubmissions() {
        document.getElementById('productForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProduct();
        });

        document.getElementById('purchaseForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.savePurchaseOrder();
        });

        document.getElementById('salesForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveSalesOrder();
        });

        document.getElementById('stockForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.adjustStock();
        });

        // Add Inventory Item form submission
        document.getElementById('addInventoryForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveInventoryItem();
        });

        // Inventory edit form submission
        document.getElementById('inventoryEditForm')?.addEventListener('submit', (e) => this.saveInventoryEdit(e));
    }

    // Navigation
    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show selected section
        const section = document.getElementById(sectionId);
        if (section) {
            section.classList.add('active');
        }

        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Load section data
        switch(sectionId) {
            case 'dashboard':
                this.updateDashboard();
                break;
            case 'products':
                this.loadProducts();
                break;
            case 'inventory':
                this.loadInventory();
                break;
            case 'purchases':
                this.loadPurchases();
                break;
            case 'sales':
                this.loadSales();
                break;
            case 'reports':
                this.loadReports();
                break;
        }
    }

    // Dashboard
    updateDashboard() {
        // Calculate metrics
        const totalValue = this.data.products.reduce((sum, product) => 
            sum + (product.currentStock * product.costPrice), 0);
        
        const lowStockProducts = this.data.products.filter(p => p.currentStock <= p.minStock);
        
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        const monthlySales = this.data.salesOrders
            .filter(order => {
                const orderDate = new Date(order.date);
                return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
            })
            .reduce((sum, order) => sum + order.totalAmount, 0);
        
        const activeOrders = this.data.salesOrders.filter(order => 
            order.status === 'Processing' || order.status === 'Shipped').length + 
            this.data.purchaseOrders.filter(order => 
                order.status === 'Pending' || order.status === 'Partial').length;

        // Allow manual override of total inventory value; show NA if not set
        const override = this.data.inventoryTotalValueOverride;
        if (override === null || override === undefined || Number.isNaN(Number(override))) {
            document.getElementById('totalInventoryValue').textContent = 'NA';
        } else {
            document.getElementById('totalInventoryValue').textContent = `₹${Number(override).toLocaleString('en-IN')}`;
        }
        document.getElementById('lowStockCount').textContent = lowStockProducts.length;
        document.getElementById('monthlySales').textContent = `₹${monthlySales.toLocaleString('en-IN')}`;
        document.getElementById('activeOrders').textContent = activeOrders;

        // Load critical alerts
        this.loadCriticalAlerts();
        
        // Load recent transactions
        this.loadRecentTransactions();
        
        // Load charts
        this.loadDashboardCharts();
    }

    loadCriticalAlerts() {
        const alertsContainer = document.getElementById('criticalAlerts');
        if (!alertsContainer) return;

        const lowStockProducts = this.data.products.filter(p => p.currentStock <= p.minStock);
        const criticalProducts = lowStockProducts.slice(0, 5); // Show top 5 critical items
        
        alertsContainer.innerHTML = '';
        
        if (criticalProducts.length === 0) {
            alertsContainer.innerHTML = '<div class="empty-state"><p>No critical alerts</p></div>';
            return;
        }

        criticalProducts.forEach(product => {
            const alertItem = document.createElement('div');
            alertItem.className = `alert-item ${product.currentStock === 0 ? 'critical' : 'warning'}`;
            
            alertItem.innerHTML = `
                <div>
                    <strong>${product.name}</strong>
                    <small>${product.sku}</small>
                </div>
                <div class="text-right">
                    <strong>${product.currentStock}</strong> / ${product.minStock}
                    <small>${product.currentStock === 0 ? 'Out of Stock' : 'Low Stock'}</small>
                </div>
            `;
            
            alertsContainer.appendChild(alertItem);
        });

        // Update alert count
        document.getElementById('alertCount').textContent = `${lowStockProducts.length} Items`;
    }

    loadRecentTransactions() {
        const transactionsContainer = document.getElementById('recentTransactions');
        if (!transactionsContainer) return;

        // Combine recent sales and purchases
        const recentSales = this.data.salesOrders
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 3)
            .map(order => ({
                type: 'Sale',
                reference: order.soNumber,
                amount: order.totalAmount,
                date: order.date,
                party: this.getCustomerName(order.customer)
            }));

        const recentPurchases = this.data.purchaseOrders
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 2)
            .map(order => ({
                type: 'Purchase',
                reference: order.poNumber,
                amount: order.totalAmount,
                date: order.date,
                party: this.getSupplierName(order.supplier)
            }));

        const allTransactions = [...recentSales, ...recentPurchases]
            .sort((a, b) => new Date(b.date) - new Date(a.date));

        transactionsContainer.innerHTML = '';

        if (allTransactions.length === 0) {
            transactionsContainer.innerHTML = '<div class="empty-state"><p>No recent transactions</p></div>';
            return;
        }

        allTransactions.forEach(transaction => {
            const transactionItem = document.createElement('div');
            transactionItem.className = 'transaction-item';
            
            transactionItem.innerHTML = `
                <div>
                    <strong>${transaction.reference}</strong>
                    <small>${transaction.type} - ${transaction.party}</small>
                </div>
                <div class="text-right">
                    <strong>₹${transaction.amount.toLocaleString('en-IN')}</strong>
                    <small>${new Date(transaction.date).toLocaleDateString()}</small>
                </div>
            `;
            
            transactionsContainer.appendChild(transactionItem);
        });
    }

    loadDashboardCharts() {
        // Sales Performance Chart
        this.loadSalesChart();
        
        // Inventory Status Chart  
        this.loadInventoryChart();
    }

    loadSalesChart() {
        const ctx = document.getElementById('salesChart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.charts.sales) {
            this.charts.sales.destroy();
        }

        // Generate sales data for last 6 months
        const months = [];
        const salesData = [];
        
        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            months.push(date.toLocaleDateString('en-IN', { month: 'short' }));
            
            // Calculate sales for this month
            const monthSales = this.data.salesOrders
                .filter(order => {
                    const orderDate = new Date(order.date);
                    return orderDate.getMonth() === date.getMonth() && 
                           orderDate.getFullYear() === date.getFullYear();
                })
                .reduce((sum, order) => sum + order.totalAmount, 0);
            
            salesData.push(monthSales);
        }

        this.charts.sales = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Sales Revenue',
                    data: salesData,
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toLocaleString('en-IN');
                            }
                        }
                    }
                }
            }
        });
    }

    loadInventoryChart() {
        const ctx = document.getElementById('inventoryChart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.charts.inventory) {
            this.charts.inventory.destroy();
        }

        // Calculate inventory status
        const inStock = this.data.products.filter(p => p.currentStock > p.minStock).length;
        const lowStock = this.data.products.filter(p => p.currentStock <= p.minStock && p.currentStock > 0).length;
        const outOfStock = this.data.products.filter(p => p.currentStock === 0).length;

        this.charts.inventory = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['In Stock', 'Low Stock', 'Out of Stock'],
                datasets: [{
                    data: [inStock, lowStock, outOfStock],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Products Section
    loadProducts() {
        const tbody = document.querySelector('#productsTable tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.data.products.forEach(product => {
            const supplier = this.getSupplierName(product.supplier);
            const status = this.getStockStatus(product);
            const statusClass = this.getStockStatusClass(product);

            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${product.sku}</strong></td>
                <td>${product.name}</td>
                <td>${product.boxStyle}</td>
                <td>${product.dimensions}"</td>
                <td>${product.fluteType}</td>
                <td>${product.gsm}</td>
                <td>${product.color}</td>
                <td class="text-right">₹${product.unitPrice.toFixed(2)}</td>
                <td class="text-right">${product.currentStock.toLocaleString()}</td>
                <td><span class="status-badge ${statusClass}">${status}</span></td>
                <td class="text-nowrap">
                    <button class="action-btn view" onclick="app.viewProduct('${product.id}')">View</button>
                    <button class="action-btn edit" onclick="app.editProduct('${product.id}')">Edit</button>
                    <button class="action-btn delete" onclick="app.deleteProduct('${product.id}')">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });

        // Update product count
        document.getElementById('productCount').textContent = `${this.data.products.length} products`;
    }

    // Inventory Section
    loadInventory() {
        const tbody = document.querySelector('#inventoryTable tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.data.products.forEach(product => {
            const totalValue = product.currentStock * product.costPrice;
            const status = this.getStockStatus(product);
            const statusClass = this.getStockStatusClass(product);

                const row = document.createElement('tr');
                // mark the row with product id so edits can read the current displayed values
                row.dataset.productId = product.id;
                row.innerHTML = `
                    <td>${this.formatDateForDisplay(product.lastUpdated)}</td>
                <td>${product.boxStyle}</td>
                <td>${product.sku}</td>
                <td class="text-right">${product.dimensions}</td>
                <td class="text-right">${product.fluteType}</td>
                <td class="text-right">${product.gsm}</td>
                <td class="text-right">${product.currentStock.toLocaleString()}</td>
                <td><span class="status-badge ${statusClass}">${status}</span></td>
                <td class="text-right">₹${totalValue.toLocaleString('en-IN')}</td>
                <td class="text-nowrap">
                    <button class="action-btn edit" onclick="app.openInventoryEditModal('${product.id}')">Edit</button>
                    <button class="action-btn delete" onclick="app.deleteProduct('${product.id}')">Delete</button>
                </td>
            `;
            tbody.appendChild(row);

            // Allow selecting a row to use as source for 'Add New Item'
            row.addEventListener('click', (e) => {
                // Don't select when clicking action buttons inside the row
                if (e.target.closest('button')) return;
                // Toggle selection
                const previously = tbody.querySelector('tr.selected');
                if (previously && previously !== row) previously.classList.remove('selected');
                row.classList.toggle('selected');
            });
        });

        // Update inventory summary
        this.updateInventorySummary();

        // Update inventory count
        document.getElementById('inventoryCount').textContent = `${this.data.products.length} items`;
    }

    updateInventorySummary() {
        const totalItems = this.data.products.reduce((sum, p) => sum + p.currentStock, 0);
        const computedTotalValue = this.data.products.reduce((sum, p) => sum + (p.currentStock * p.costPrice), 0);
        const lowStock = this.data.products.filter(p => p.currentStock <= p.minStock && p.currentStock > 0).length;
        const outOfStock = this.data.products.filter(p => p.currentStock === 0).length;

        // Use manual override if set, otherwise display 'NA'
        const override = this.data.inventoryTotalValueOverride;
        document.getElementById('totalItems').textContent = totalItems.toLocaleString();
        if (override === null || override === undefined || Number.isNaN(Number(override))) {
            document.getElementById('totalValue').textContent = 'NA';
        } else {
            document.getElementById('totalValue').textContent = `₹${Number(override).toLocaleString('en-IN')}`;
        }
        // always keep computedTotalValue available if needed elsewhere
        this._computedInventoryTotalValue = computedTotalValue;
        document.getElementById('lowStockItems').textContent = lowStock;
        document.getElementById('outOfStockItems').textContent = outOfStock;
    }

    // Date helpers: display as dd,mm,yyyy and parse display back to ISO YYYY-MM-DD
    formatDateForDisplay(dateStr) {
        if (!dateStr) return '';
        try {
            const iso = new Date(dateStr);
            if (!isNaN(iso.getTime())) {
                const dd = String(iso.getDate()).padStart(2, '0');
                const mm = String(iso.getMonth() + 1).padStart(2, '0');
                const yyyy = iso.getFullYear();
                return `${dd}/${mm}/${yyyy}`;
            }
        } catch (e) {
            // fallthrough
        }

        // Handle yyyy-mm-dd or yyyy/mm/dd
        const ymd = dateStr.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})$/);
        if (ymd) {
            const yyyy = ymd[1];
            const mm = String(ymd[2]).padStart(2, '0');
            const dd = String(ymd[3]).padStart(2, '0');
            return `${dd}/${mm}/${yyyy}`;
        }

        // dd-mm-yyyy or dd/mm/yyyy or dd,mm,yyyy
        const dmy = dateStr.match(/^(\d{1,2})[-\/,](\d{1,2})[-\/,](\d{4})$/);
        if (dmy) {
            const dd = String(dmy[1]).padStart(2, '0');
            const mm = String(dmy[2]).padStart(2, '0');
            const yyyy = dmy[3];
            return `${dd}/${mm}/${yyyy}`;
        }

        // Fallback: return original
        return dateStr;
    }

    parseDisplayDateToISO(displayDate) {
        if (!displayDate) return '';
        const s = displayDate.toString().trim();
        // If already ISO-like yyyy-mm-dd
        const isoMatch = s.match(/^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})$/);
        if (isoMatch) {
            const yyyy = isoMatch[1];
            const mm = String(isoMatch[2]).padStart(2, '0');
            const dd = String(isoMatch[3]).padStart(2, '0');
            return `${yyyy}-${mm}-${dd}`;
        }

        // If display uses commas dd,mm,yyyy or dd-mm-yyyy
        const dmyComma = s.match(/^(\d{1,2})[,\-\/](\d{1,2})[,\-\/](\d{4})$/);
        if (dmyComma) {
            const dd = String(dmyComma[1]).padStart(2, '0');
            const mm = String(dmyComma[2]).padStart(2, '0');
            const yyyy = dmyComma[3];
            return `${yyyy}-${mm}-${dd}`;
        }

        // Try Date parse fallback
        const dt = new Date(s);
        if (!isNaN(dt.getTime())) {
            const dd = String(dt.getDate()).padStart(2, '0');
            const mm = String(dt.getMonth() + 1).padStart(2, '0');
            const yyyy = dt.getFullYear();
            return `${yyyy}-${mm}-${dd}`;
        }

        return '';
    }

    clearInventoryOverride() {
        this.data.inventoryTotalValueOverride = null;
        this.saveInventoryOverrideToStorage(null);
        // Save to localStorage immediately
        this.saveDataToStorage();
        // clear modal input if open
        const overrideInput = document.getElementById('inventoryValueOverride');
        if (overrideInput) overrideInput.value = '';
        this.updateDashboard();
        this.updateInventorySummary();
        this.showAlert('Inventory total override cleared.', 'success');
    }

    // Purchases Section
    loadPurchases() {
        const tbody = document.querySelector('#purchasesTable tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.data.purchaseOrders.forEach(order => {
            const supplier = this.getSupplierName(order.supplier);
            const statusClass = this.getOrderStatusClass(order.status);
            const itemCount = order.items ? order.items.length : 0;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${order.poNumber}</strong></td>
                <td>${supplier}</td>
                <td>${new Date(order.date).toLocaleDateString()}</td>
                <td>${order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : '-'}</td>
                <td class="text-right">₹${order.totalAmount.toLocaleString('en-IN')}</td>
                <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                <td class="text-center">${itemCount}</td>
                <td class="text-nowrap">
                    <button class="action-btn view" onclick="app.viewPurchaseOrder('${order.id}')">View</button>
                    ${order.status === 'Pending' ? `<button class="action-btn edit" onclick="app.receivePurchaseOrder('${order.id}')">Receive</button>` : ''}
                </td>
            `;
            tbody.appendChild(row);
        });

        // Update purchase summary
        this.updatePurchaseSummary();
        
        // Update purchase count
        document.getElementById('purchaseCount').textContent = `${this.data.purchaseOrders.length} orders`;
    }

    updatePurchaseSummary() {
        const totalPOs = this.data.purchaseOrders.length;
        const pendingPOs = this.data.purchaseOrders.filter(po => po.status === 'Pending' || po.status === 'Partial').length;
        
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        const monthlyPurchases = this.data.purchaseOrders
            .filter(order => {
                const orderDate = new Date(order.date);
                return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
            })
            .reduce((sum, order) => sum + order.totalAmount, 0);
        
        const activeSuppliers = new Set(this.data.purchaseOrders.map(po => po.supplier)).size;

        document.getElementById('totalPOs').textContent = totalPOs;
        document.getElementById('pendingPOs').textContent = pendingPOs;
        document.getElementById('monthlyPurchases').textContent = `₹${monthlyPurchases.toLocaleString('en-IN')}`;
        document.getElementById('activeSuppliers').textContent = activeSuppliers;
    }

    // Sales Section
    loadSales() {
        const tbody = document.querySelector('#salesTable tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.data.salesOrders.forEach(order => {
            const customer = this.getCustomerName(order.customer);
            const statusClass = this.getOrderStatusClass(order.status);

            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${order.soNumber}</strong></td>
                <td>${customer}</td>
                <td>${new Date(order.date).toLocaleDateString()}</td>
                <td>${order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : '-'}</td>
                <td class="text-right">₹${order.subtotal.toLocaleString('en-IN')}</td>
                <td class="text-right">₹${order.gst.toLocaleString('en-IN')}</td>
                <td class="text-right">₹${order.totalAmount.toLocaleString('en-IN')}</td>
                <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                <td class="text-nowrap">
                    <button class="action-btn view" onclick="app.viewSalesOrder('${order.id}')">View</button>
                    ${order.status === 'Processing' ? `<button class="action-btn edit" onclick="app.shipSalesOrder('${order.id}')">Ship</button>` : ''}
                </td>
            `;
            tbody.appendChild(row);
        });

        // Update sales summary
        this.updateSalesSummary();
        
        // Update sales count
        document.getElementById('salesCount').textContent = `${this.data.salesOrders.length} orders`;
    }

    updateSalesSummary() {
        const totalSOs = this.data.salesOrders.length;
        const processingSOs = this.data.salesOrders.filter(so => so.status === 'Processing' || so.status === 'Shipped').length;
        
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        const monthlyRevenue = this.data.salesOrders
            .filter(order => {
                const orderDate = new Date(order.date);
                return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
            })
            .reduce((sum, order) => sum + order.totalAmount, 0);
        
        const activeCustomers = new Set(this.data.salesOrders.map(so => so.customer)).size;

        document.getElementById('totalSOs').textContent = totalSOs;
        document.getElementById('processingSOs').textContent = processingSOs;
        document.getElementById('monthlyRevenue').textContent = `₹${monthlyRevenue.toLocaleString('en-IN')}`;
        document.getElementById('activeCustomers').textContent = activeCustomers;
    }

    // Reports Section
    loadReports() {
        this.calculateReportMetrics();
        this.loadReportCharts();
    }

    calculateReportMetrics() {
        // Sales Analytics
        const totalSalesValue = this.data.salesOrders.reduce((sum, order) => sum + order.totalAmount, 0);
        const completedOrders = this.data.salesOrders.filter(order => order.status === 'Delivered').length;
        const avgOrderValue = completedOrders > 0 ? totalSalesValue / completedOrders : 0;
        const topCustomer = this.getTopCustomer();

        document.getElementById('totalSalesValue').textContent = `₹${totalSalesValue.toLocaleString('en-IN')}`;
        document.getElementById('completedOrders').textContent = completedOrders;
        document.getElementById('avgOrderValue').textContent = `₹${avgOrderValue.toLocaleString('en-IN')}`;
        document.getElementById('topCustomer').textContent = topCustomer || '-';

        // Inventory Analysis
        const inventoryValue = this.data.products.reduce((sum, product) => 
            sum + (product.currentStock * product.costPrice), 0);
        const totalProducts = this.data.products.length;
        const stockTurns = this.calculateStockTurns();
        const deadStock = this.calculateDeadStock();

        document.getElementById('inventoryValue').textContent = `₹${inventoryValue.toLocaleString('en-IN')}`;
        document.getElementById('totalProducts').textContent = totalProducts;
        document.getElementById('stockTurns').textContent = `${stockTurns.toFixed(1)}x`;
        document.getElementById('deadStock').textContent = `₹${deadStock.toLocaleString('en-IN')}`;

        // Purchase Summary
        const totalPurchaseValue = this.data.purchaseOrders.reduce((sum, order) => sum + order.totalAmount, 0);
        const totalPurchaseOrders = this.data.purchaseOrders.length;
        const topSupplier = this.getTopSupplier();
        const pendingDeliveries = this.data.purchaseOrders.filter(order => 
            order.status === 'Pending' || order.status === 'Partial').length;

        document.getElementById('totalPurchaseValue').textContent = `₹${totalPurchaseValue.toLocaleString('en-IN')}`;
        document.getElementById('totalPurchaseOrders').textContent = totalPurchaseOrders;
        document.getElementById('topSupplier').textContent = topSupplier || '-';
        document.getElementById('pendingDeliveries').textContent = pendingDeliveries;

        // Profit Analysis
        const grossProfit = this.calculateGrossProfit();
        const cogs = this.calculateCOGS();
        const profitMargin = totalSalesValue > 0 ? (grossProfit / totalSalesValue) * 100 : 0;
        const operatingRatio = totalPurchaseValue > 0 ? (totalSalesValue / totalPurchaseValue) * 100 : 0;

        document.getElementById('grossProfit').textContent = `₹${grossProfit.toLocaleString('en-IN')}`;
        document.getElementById('profitMargin').textContent = `${profitMargin.toFixed(1)}%`;
        document.getElementById('cogs').textContent = `₹${cogs.toLocaleString('en-IN')}`;
        document.getElementById('operatingRatio').textContent = `${operatingRatio.toFixed(1)}%`;
    }

    loadReportCharts() {
        this.loadTopProductsChart();
        this.loadTrendsChart();
    }

    loadTopProductsChart() {
        const ctx = document.getElementById('topProductsChart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.charts.topProducts) {
            this.charts.topProducts.destroy();
        }

        // Calculate top selling products
        const productSales = {};
        this.data.salesOrders.forEach(order => {
            if (order.items) {
                order.items.forEach(item => {
                    if (!productSales[item.productId]) {
                        productSales[item.productId] = 0;
                    }
                    productSales[item.productId] += item.quantity * item.unitPrice;
                });
            }
        });

        const topProducts = Object.entries(productSales)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([productId, value]) => ({
                product: this.getProductName(productId),
                value: value
            }));

        this.charts.topProducts = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: topProducts.map(p => p.product),
                datasets: [{
                    label: 'Sales Value',
                    data: topProducts.map(p => p.value),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toLocaleString('en-IN');
                            }
                        }
                    }
                }
            }
        });
    }

    loadTrendsChart() {
        const ctx = document.getElementById('trendsChart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.charts.trends) {
            this.charts.trends.destroy();
        }

        // Generate monthly trends data
        const months = [];
        const salesData = [];
        const purchaseData = [];
        
        for (let i = 11; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            months.push(date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }));
            
            // Calculate sales and purchases for this month
            const monthSales = this.data.salesOrders
                .filter(order => {
                    const orderDate = new Date(order.date);
                    return orderDate.getMonth() === date.getMonth() && 
                           orderDate.getFullYear() === date.getFullYear();
                })
                .reduce((sum, order) => sum + order.totalAmount, 0);
                
            const monthPurchases = this.data.purchaseOrders
                .filter(order => {
                    const orderDate = new Date(order.date);
                    return orderDate.getMonth() === date.getMonth() && 
                           orderDate.getFullYear() === date.getFullYear();
                })
                .reduce((sum, order) => sum + order.totalAmount, 0);
            
            salesData.push(monthSales);
            purchaseData.push(monthPurchases);
        }

        this.charts.trends = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Sales',
                    data: salesData,
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4
                }, {
                    label: 'Purchases',
                    data: purchaseData,
                    borderColor: '#FFC185',
                    backgroundColor: 'rgba(255, 193, 133, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toLocaleString('en-IN');
                            }
                        }
                    }
                }
            }
        });
    }

    // Modal Operations
    openProductModal(productId = null) {
        const modal = document.getElementById('productModal');
        const form = document.getElementById('productForm');
        const title = document.getElementById('productModalTitle');
        
        form.reset();
        this.populateSupplierSelect('productSupplier');

        if (productId) {
            title.textContent = 'Edit Product';
            const product = this.data.products.find(p => p.id === productId);
            if (product) {
                document.getElementById('productSku').value = product.sku;
                // Make SKU read-only when editing from inventory
                document.getElementById('productSku').readOnly = true;
                document.getElementById('productName').value = product.name;
                document.getElementById('productBoxStyle').value = product.boxStyle;
                document.getElementById('productDimensions').value = product.dimensions;
                document.getElementById('productFluteType').value = product.fluteType;
                document.getElementById('productGsm').value = product.gsm;
                document.getElementById('productColor').value = product.color;
                document.getElementById('productSupplier').value = product.supplier;
                document.getElementById('productUnitPrice').value = product.unitPrice;
                document.getElementById('productCostPrice').value = product.costPrice;
                document.getElementById('productMinStock').value = product.minStock;
                document.getElementById('productCurrentStock').value = product.currentStock;
                document.getElementById('productLocation').value = product.location || '';
                form.dataset.productId = productId;

                // Update computed total display
                const computedEl = document.getElementById('productComputedTotal');
                if (computedEl) {
                    const total = (Number(product.costPrice) || 0) * (Number(product.currentStock) || 0);
                    computedEl.textContent = `₹${total.toLocaleString('en-IN')}`;
                }

                // Wire input changes to update computed total live
                const costInput = document.getElementById('productCostPrice');
                const stockInput = document.getElementById('productCurrentStock');
                if (costInput && stockInput) {
                    costInput.oninput = () => {
                        const c = parseFloat(costInput.value) || 0;
                        const s = parseInt(stockInput.value) || 0;
                        if (computedEl) computedEl.textContent = `₹${(c * s).toLocaleString('en-IN')}`;
                    };
                    stockInput.oninput = () => {
                        const c = parseFloat(costInput.value) || 0;
                        const s = parseInt(stockInput.value) || 0;
                        if (computedEl) computedEl.textContent = `₹${(c * s).toLocaleString('en-IN')}`;
                    };
                }
            }
        } else {
            title.textContent = 'Add Product';
            delete form.dataset.productId;
            // Ensure SKU editable for new products
            document.getElementById('productSku').readOnly = false;
            const computedEl = document.getElementById('productComputedTotal');
            if (computedEl) computedEl.textContent = '₹0';
        }

        modal.classList.remove('hidden');
        // Ensure modal is scrolled to top and first input is focused for immediate editing
        setTimeout(() => {
            try {
                modal.scrollTop = 0;
                const firstInput = modal.querySelector('input:not([type=hidden]), select, textarea');
                if (firstInput) firstInput.focus();
            } catch (e) {
                // ignore focus errors
            }
        }, 50);
    }

    openPurchaseModal() {
        const modal = document.getElementById('purchaseModal');
        const form = document.getElementById('purchaseForm');
        
        form.reset();
        this.populateSupplierSelect('poSupplier');
        
        // Set default values
        const nextPoNumber = `PO-${new Date().getFullYear()}-${String(this.data.purchaseOrders.length + 1).padStart(3, '0')}`;
        document.getElementById('poNumber').value = nextPoNumber;
        document.getElementById('poDate').value = new Date().toISOString().split('T')[0];
        
        // Set default delivery date (7 days from now)
        const deliveryDate = new Date();
        deliveryDate.setDate(deliveryDate.getDate() + 7);
        document.getElementById('poDeliveryDate').value = deliveryDate.toISOString().split('T')[0];
        
        // Reset items
        const itemsContainer = document.getElementById('purchaseItems');
        itemsContainer.innerHTML = '';
        this.addPurchaseItem();
        
        modal.classList.remove('hidden');
    }

    openSalesModal() {
        const modal = document.getElementById('salesModal');
        const form = document.getElementById('salesForm');
        
        form.reset();
        this.populateCustomerSelect('soCustomer');
        
        // Set default values
        const nextSoNumber = `SO-${new Date().getFullYear()}-${String(this.data.salesOrders.length + 1).padStart(3, '0')}`;
        document.getElementById('soNumber').value = nextSoNumber;
        document.getElementById('soDate').value = new Date().toISOString().split('T')[0];
        
        // Set default delivery date (5 days from now)
        const deliveryDate = new Date();
        deliveryDate.setDate(deliveryDate.getDate() + 5);
        document.getElementById('soDeliveryDate').value = deliveryDate.toISOString().split('T')[0];
        
        // Reset items
        const itemsContainer = document.getElementById('salesItems');
        itemsContainer.innerHTML = '';
        this.addSalesItem();
        
        modal.classList.remove('hidden');
    }

    openAddItemModal() {
        const modal = document.getElementById('stockModal');
        const form = document.getElementById('stockForm');
        const modalTitle = document.getElementById('stockModalTitle');
        const adjustmentTypeSelect = document.getElementById('adjustmentType');

        form.reset();
        this.populateProductSelect('stockProduct');
        modalTitle.textContent = 'Add Item to Inventory';
        adjustmentTypeSelect.value = 'add';
        adjustmentTypeSelect.disabled = true; // Force add mode

        modal.classList.remove('hidden');
    }

    openAddInventoryModal() {
        const modal = document.getElementById('addInventoryModal');
        const form = document.getElementById('addInventoryForm');

        form.reset();

        // Set default date to today
        const dateInput = form.querySelector('#invDate');
        if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];

        // Wire live update for computed total scoped to the form (avoids duplicate ID issues)
        const stockInput = form.querySelector('#invStock');
        const unitInput = form.querySelector('#invUnitValue');
        const computedEl = form.querySelector('#invComputedTotal');

        const updateComputed = () => {
            const stock = parseInt((stockInput?.value || '').toString().replace(/[^0-9.-]/g, '')) || 0;
            const unitValue = parseFloat((unitInput?.value || '').toString().replace(/[^0-9.-]/g, '')) || 0;
            const total = stock * unitValue;
            if (computedEl) computedEl.textContent = `₹${total.toLocaleString('en-IN')}`;
        };

        if (stockInput) stockInput.oninput = updateComputed;
        if (unitInput) unitInput.oninput = updateComputed;

        updateComputed();

        modal.classList.remove('hidden');
    }

    openRemoveItemModal() {
        const modal = document.getElementById('stockModal');
        const form = document.getElementById('stockForm');
        const modalTitle = document.getElementById('stockModalTitle');
        const adjustmentTypeSelect = document.getElementById('adjustmentType');

        form.reset();
        this.populateProductSelect('stockProduct');
        modalTitle.textContent = 'Remove Item from Inventory';
        adjustmentTypeSelect.value = 'remove';
        adjustmentTypeSelect.disabled = true; // Force remove mode

        modal.classList.remove('hidden');
    }

    openStockModal() {
        const modal = document.getElementById('stockModal');
        const form = document.getElementById('stockForm');
        const modalTitle = document.getElementById('stockModalTitle');
        const adjustmentTypeSelect = document.getElementById('adjustmentType');

        form.reset();
        this.populateProductSelect('stockProduct');
        modalTitle.textContent = 'Stock Adjustment';
        adjustmentTypeSelect.disabled = false; // Allow all modes

        // Prefill override input from current data (or persisted value)
        const overrideInput = document.getElementById('inventoryValueOverride');
        if (overrideInput) {
            const override = this.data.inventoryTotalValueOverride;
            overrideInput.value = (override === null || override === undefined) ? '' : String(override);
        }

        modal.classList.remove('hidden');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.add('hidden');
    }

    // Inventory edit modal operations
    openInventoryEditModal(productId) {
        const modal = document.getElementById('inventoryEditModal');
        const form = document.getElementById('inventoryEditForm');
        if (!modal || !form) return;

        form.reset();
        delete form.dataset.productId;

        const product = this.data.products.find(p => p.id === productId);
        if (!product) {
            this.showAlert('Product not found.', 'error');
            return;
        }

        // Populate fields (SKU readonly)
        document.getElementById('invSku').value = product.sku || '';
        document.getElementById('invBoxStyle').value = product.boxStyle || '';
        document.getElementById('invDimensions').value = product.dimensions || '';
        document.getElementById('invFluteType').value = product.fluteType || '';
        document.getElementById('invGsm').value = product.gsm || '';
        document.getElementById('invStock').value = product.currentStock || 0;
        // Prefer costPrice for unit value; fallback to unitPrice then 0
        document.getElementById('invUnitValue').value = (product.costPrice !== undefined && product.costPrice !== null) ? product.costPrice : (product.unitPrice || 0);

        // Set form product id so save knows which product to update
        form.dataset.productId = productId;

        // Compute and display computed total
        const computedEl = document.getElementById('invComputedTotal');
        const updateComputed = () => {
            const stock = parseInt(document.getElementById('invStock').value) || 0;
            const unit = parseFloat(document.getElementById('invUnitValue').value) || 0;
            if (computedEl) computedEl.textContent = `₹${(stock * unit).toLocaleString('en-IN')}`;
        };

        // Wire live update handlers
        const stockInput = document.getElementById('invStock');
        const unitInput = document.getElementById('invUnitValue');
        if (stockInput) stockInput.oninput = updateComputed;
        if (unitInput) unitInput.oninput = updateComputed;

        updateComputed();

        modal.classList.remove('hidden');
        // focus first editable field
        setTimeout(() => {
            const first = document.getElementById('invDimensions');
            if (first) first.focus();
        }, 50);
    }

    saveInventoryEdit(e) {
        if (e && e.preventDefault) e.preventDefault();
        const form = document.getElementById('inventoryEditForm');
        if (!form) return;
        const productId = form.dataset.productId;
        if (!productId) {
            this.showAlert('No product selected for inventory edit.', 'error');
            return;
        }

        const product = this.data.products.find(p => p.id === productId);
        if (!product) {
            this.showAlert('Product not found.', 'error');
            return;
        }

        // Read values from form
        const dimensions = document.getElementById('invDimensions').value;
        const fluteType = document.getElementById('invFluteType').value;
        const gsm = parseInt(document.getElementById('invGsm').value) || 0;
        const stock = parseInt(document.getElementById('invStock').value) || 0;
        const unitValue = parseFloat(document.getElementById('invUnitValue').value) || 0;

        // Update product fields
        product.dimensions = dimensions;
        product.fluteType = fluteType;
        product.gsm = gsm;
        product.currentStock = stock;
        product.costPrice = unitValue;
        product.lastUpdated = new Date().toISOString().split('T')[0];

        // Save to localStorage immediately
        this.saveDataToStorage();

        // Close modal and refresh views
        this.closeModal('inventoryEditModal');
        this.loadInventory();
        this.loadProducts();
        this.updateDashboard();
        this.showAlert('Inventory updated successfully!', 'success');
    }

    // Open Add Product modal prefilled from selected inventory row (if any)
    openProductModalFromInventory() {
        const tbody = document.querySelector('#inventoryTable tbody');
        if (!tbody) {
            this.openProductModal();
            return;
        }

        const tr = tbody.querySelector('tr.selected');
        if (!tr) {
            // No selection — open blank add product modal
            this.openProductModal();
            return;
        }

        // Extract values from the selected row's cells
        const cells = tr.querySelectorAll('td');
        // Table layout: 0=date,1=boxStyle,2=sku,3=dimensions,4=fluteType,5=gsm,6=currentStock,7=status,8=totalValue,9=actions
        const sku = (cells[2]?.textContent || '').trim();
        const boxStyle = (cells[1]?.textContent || '').trim();
        const dimensions = (cells[3]?.textContent || '').trim().replace(/"/g, '');
        const fluteType = (cells[4]?.textContent || '').trim();
        const gsm = parseInt((cells[5]?.textContent || '0').toString().replace(/[^0-9]/g, '')) || 0;
        const currentStock = parseInt((cells[6]?.textContent || '0').toString().replace(/[^0-9]/g, '')) || 0;
        const totalValueRaw = (cells[8]?.textContent || '').toString().replace(/[₹,\s]/g, '');
        const totalValue = parseFloat(totalValueRaw) || 0;

        // Compute costPrice (unit cost) from totalValue/currentStock when possible
        const costPrice = (currentStock > 0 && totalValue > 0) ? (totalValue / currentStock) : 0;

        // Open product modal in Add mode (no productId set)
        this.openProductModal(null);

        // Ensure SKU is editable for new product
        const skuEl = document.getElementById('productSku'); if (skuEl) skuEl.readOnly = false;

        // Prefill fields
        if (skuEl) skuEl.value = sku;
        const nameEl = document.getElementById('productName'); if (nameEl) nameEl.value = '';
        const boxStyleEl = document.getElementById('productBoxStyle'); if (boxStyleEl) boxStyleEl.value = boxStyle;
        const dimEl = document.getElementById('productDimensions'); if (dimEl) dimEl.value = dimensions;
        const fluteEl = document.getElementById('productFluteType'); if (fluteEl) fluteEl.value = fluteType;
        const gsmEl = document.getElementById('productGsm'); if (gsmEl) gsmEl.value = gsm;
        const unitPriceEl = document.getElementById('productUnitPrice'); if (unitPriceEl) unitPriceEl.value = '';
        const costEl = document.getElementById('productCostPrice'); if (costEl) costEl.value = costPrice ? costPrice.toFixed(2) : '';
        const minStockEl = document.getElementById('productMinStock'); if (minStockEl) minStockEl.value = 0;
        const stockEl = document.getElementById('productCurrentStock'); if (stockEl) stockEl.value = currentStock;
        const locationEl = document.getElementById('productLocation'); if (locationEl) locationEl.value = '';

        // Update computed total display
        const computedEl = document.getElementById('productComputedTotal');
        if (computedEl) computedEl.textContent = `₹${((parseFloat(costEl?.value) || 0) * (parseInt(stockEl?.value) || 0)).toLocaleString('en-IN')}`;
    }

    // Open Add Inventory modal and prefill from selected inventory row (if any)
    openAddInventoryModalFromSelection() {
        const tbody = document.querySelector('#inventoryTable tbody');
        if (!tbody) {
            this.openAddInventoryModal();
            return;
        }

        const tr = tbody.querySelector('tr.selected');
        if (!tr) {
            this.openAddInventoryModal();
            return;
        }

        const cells = tr.querySelectorAll('td');
        // Table layout: 0=date,1=boxStyle,2=sku,3=dimensions,4=fluteType,5=gsm,6=currentStock,7=status,8=totalValue,9=actions
        const date = (cells[0]?.textContent || '').trim();
        const boxStyle = (cells[1]?.textContent || '').trim();
        const sku = (cells[2]?.textContent || '').trim();
        const dimensions = (cells[3]?.textContent || '').trim().replace(/"/g, '');
        const flute = (cells[4]?.textContent || '').trim();
        const gsm = parseInt((cells[5]?.textContent || '0').toString().replace(/[^0-9]/g, '')) || 0;
        const stock = parseInt((cells[6]?.textContent || '0').toString().replace(/[^0-9]/g, '')) || 0;
        const totalRaw = (cells[8]?.textContent || '').toString().replace(/[₹,\s]/g, '');
        const total = parseFloat(totalRaw) || 0;
        const unit = (stock > 0) ? (total / stock) : 0;

        // Open the add modal and prefill
        this.openAddInventoryModal();

    const dateEl = document.getElementById('invDate'); if (dateEl) dateEl.value = (this.parseDisplayDateToISO(date) || new Date().toISOString().split('T')[0]);
        const typeEl = document.getElementById('invProductType'); if (typeEl) typeEl.value = boxStyle || '';
        const reelEl = document.getElementById('invReelNo'); if (reelEl) reelEl.value = sku || '';
        const sizeEl = document.getElementById('invSize'); if (sizeEl) sizeEl.value = dimensions || '';
        const bfEl = document.getElementById('invBF'); if (bfEl) bfEl.value = flute || '';
        const gsmEl = document.getElementById('invGSM'); if (gsmEl) gsmEl.value = gsm || '';
        const stockEl = document.getElementById('invStock'); if (stockEl) stockEl.value = stock || 0;
        const unitEl = document.getElementById('invUnitValue'); if (unitEl) unitEl.value = unit ? unit.toFixed(2) : '';

        const computedEl = document.getElementById('invComputedTotal');
        if (computedEl) computedEl.textContent = `₹${((stock || 0) * (unit || 0)).toLocaleString('en-IN')}`;
    }

    // Helper methods for populating selects
    populateSupplierSelect(selectId) {
        const select = document.getElementById(selectId);
        if (!select) return;
        
        select.innerHTML = '<option value="">Select Supplier</option>';
        this.data.suppliers.forEach(supplier => {
            const option = document.createElement('option');
            option.value = supplier.id;
            option.textContent = supplier.name;
            select.appendChild(option);
        });
    }

    populateCustomerSelect(selectId) {
        const select = document.getElementById(selectId);
        if (!select) return;
        
        select.innerHTML = '<option value="">Select Customer</option>';
        this.data.customers.forEach(customer => {
            const option = document.createElement('option');
            option.value = customer.id;
            option.textContent = customer.name;
            select.appendChild(option);
        });
    }

    populateProductSelect(selectId) {
        const select = document.getElementById(selectId);
        if (!select) return;
        
        select.innerHTML = '<option value="">Select Product</option>';
        this.data.products.forEach(product => {
            const option = document.createElement('option');
            option.value = product.id;
            option.textContent = `${product.sku} - ${product.name}`;
            select.appendChild(option);
        });
    }

    // Purchase/Sales item management
    addPurchaseItem() {
        const container = document.getElementById('purchaseItems');
        if (!container) return;
        
        const item = document.createElement('div');
        item.className = 'purchase-item';
        item.innerHTML = `
            <select class="form-control item-product" required>
                <option value="">Select Product</option>
            </select>
            <input type="number" class="form-control item-quantity" placeholder="Quantity" min="1" required>
            <input type="number" class="form-control item-price" placeholder="Unit Price" step="0.01" min="0" required>
            <button type="button" class="btn btn--sm btn--secondary remove-item">Remove</button>
        `;
        
        // Populate product select
        const productSelect = item.querySelector('.item-product');
        this.data.products.forEach(product => {
            const option = document.createElement('option');
            option.value = product.id;
            option.textContent = `${product.sku} - ${product.name}`;
            productSelect.appendChild(option);
        });

        // Auto-fill price when product is selected
        productSelect.addEventListener('change', (e) => {
            const product = this.data.products.find(p => p.id === e.target.value);
            if (product) {
                item.querySelector('.item-price').value = product.costPrice;
                this.calculatePurchaseTotal();
            }
        });

        // Event listeners
        item.querySelector('.remove-item').addEventListener('click', () => {
            if (container.children.length > 1) {
                item.remove();
                this.calculatePurchaseTotal();
            }
        });

        item.querySelector('.item-quantity').addEventListener('input', () => this.calculatePurchaseTotal());
        item.querySelector('.item-price').addEventListener('input', () => this.calculatePurchaseTotal());

        container.appendChild(item);
    }

    addSalesItem() {
        const container = document.getElementById('salesItems');
        if (!container) return;
        
        const item = document.createElement('div');
        item.className = 'sales-item';
        item.innerHTML = `
            <select class="form-control item-product" required>
                <option value="">Select Product</option>
            </select>
            <input type="number" class="form-control item-quantity" placeholder="Quantity" min="1" required>
            <input type="number" class="form-control item-price" placeholder="Unit Price" step="0.01" min="0" required>
            <button type="button" class="btn btn--sm btn--secondary remove-item">Remove</button>
        `;
        
        // Populate product select
        const productSelect = item.querySelector('.item-product');
        this.data.products.forEach(product => {
            const option = document.createElement('option');
            option.value = product.id;
            option.textContent = `${product.sku} - ${product.name} (Stock: ${product.currentStock})`;
            productSelect.appendChild(option);
        });

        // Auto-fill price when product is selected
        productSelect.addEventListener('change', (e) => {
            const product = this.data.products.find(p => p.id === e.target.value);
            if (product) {
                item.querySelector('.item-price').value = product.unitPrice;
                this.calculateSalesTotal();
            }
        });

        // Event listeners
        item.querySelector('.remove-item').addEventListener('click', () => {
            if (container.children.length > 1) {
                item.remove();
                this.calculateSalesTotal();
            }
        });

        item.querySelector('.item-quantity').addEventListener('input', () => this.calculateSalesTotal());
        item.querySelector('.item-price').addEventListener('input', () => this.calculateSalesTotal());

        container.appendChild(item);
    }

    calculatePurchaseTotal() {
        const items = document.querySelectorAll('.purchase-item');
        let subtotal = 0;
        
        items.forEach(item => {
            const quantity = parseFloat(item.querySelector('.item-quantity').value) || 0;
            const price = parseFloat(item.querySelector('.item-price').value) || 0;
            subtotal += quantity * price;
        });
        
        const gst = subtotal * 0.18; // 18% GST
        const total = subtotal + gst;
        
        document.getElementById('purchaseSubtotal').textContent = subtotal.toFixed(2);
        document.getElementById('purchaseGst').textContent = gst.toFixed(2);
        document.getElementById('purchaseTotal').textContent = total.toFixed(2);
    }

    calculateSalesTotal() {
        const items = document.querySelectorAll('.sales-item');
        let subtotal = 0;
        
        items.forEach(item => {
            const quantity = parseFloat(item.querySelector('.item-quantity').value) || 0;
            const price = parseFloat(item.querySelector('.item-price').value) || 0;
            subtotal += quantity * price;
        });
        
        const discount = subtotal * 0.05; // 5% discount
        const discountedAmount = subtotal - discount;
        const gst = discountedAmount * 0.18; // 18% GST
        const total = discountedAmount + gst;
        
        document.getElementById('salesSubtotal').textContent = subtotal.toFixed(2);
        document.getElementById('salesDiscount').textContent = discount.toFixed(2);
        document.getElementById('salesGst').textContent = gst.toFixed(2);
        document.getElementById('salesTotal').textContent = total.toFixed(2);
    }

    // Save operations
    saveProduct() {
        const form = document.getElementById('productForm');
        const productId = form.dataset.productId;

        const productData = {
            id: productId || `P${String(this.data.products.length + 1).padStart(3, '0')}`,
            sku: document.getElementById('productSku').value,
            name: document.getElementById('productName').value,
            boxStyle: document.getElementById('productBoxStyle').value,
            dimensions: document.getElementById('productDimensions').value,
            fluteType: document.getElementById('productFluteType').value,
            gsm: parseInt(document.getElementById('productGsm').value),
            color: document.getElementById('productColor').value,
            supplier: document.getElementById('productSupplier').value,
            unitPrice: parseFloat(document.getElementById('productUnitPrice').value),
            costPrice: parseFloat(document.getElementById('productCostPrice').value),
            minStock: parseInt(document.getElementById('productMinStock').value),
            currentStock: parseInt(document.getElementById('productCurrentStock').value),
            location: document.getElementById('productLocation').value,
            lastUpdated: new Date().toISOString().split('T')[0]
        };

        if (productId) {
            // Update existing product
            const index = this.data.products.findIndex(p => p.id === productId);
            this.data.products[index] = productData;
        } else {
            // Add new product
            this.data.products.push(productData);
        }

        // Save to localStorage immediately
        this.saveDataToStorage();

        this.closeModal('productModal');
        this.loadProducts();
        this.loadInventory();
        this.updateDashboard();
        this.showAlert('Product saved successfully!', 'success');
    }

    savePurchaseOrder() {
        const items = [];
        const itemElements = document.querySelectorAll('.purchase-item');
        let subtotal = 0;

        itemElements.forEach(item => {
            const productId = item.querySelector('.item-product').value;
            const quantity = parseInt(item.querySelector('.item-quantity').value);
            const unitPrice = parseFloat(item.querySelector('.item-price').value);

            if (productId && quantity && unitPrice) {
                items.push({ productId, quantity, unitPrice });
                subtotal += quantity * unitPrice;
            }
        });

        if (items.length === 0) {
            this.showAlert('Please add at least one item to the purchase order.', 'error');
            return;
        }

        const gst = subtotal * 0.18;
        const totalAmount = subtotal + gst;

        const purchaseOrder = {
            id: `PO${String(this.data.purchaseOrders.length + 1).padStart(3, '0')}`,
            poNumber: document.getElementById('poNumber').value,
            supplier: document.getElementById('poSupplier').value,
            date: document.getElementById('poDate').value,
            deliveryDate: document.getElementById('poDeliveryDate').value,
            status: 'Pending',
            items: items,
            subtotal: subtotal,
            gst: gst,
            totalAmount: totalAmount
        };

        this.data.purchaseOrders.push(purchaseOrder);

        // Save to localStorage immediately
        this.saveDataToStorage();

        this.closeModal('purchaseModal');
        this.loadPurchases();
        this.updateDashboard();
        this.showAlert('Purchase order created successfully!', 'success');
    }

    saveSalesOrder() {
        const items = [];
        const itemElements = document.querySelectorAll('.sales-item');
        let subtotal = 0;

        itemElements.forEach(item => {
            const productId = item.querySelector('.item-product').value;
            const quantity = parseInt(item.querySelector('.item-quantity').value);
            const unitPrice = parseFloat(item.querySelector('.item-price').value);

            if (productId && quantity && unitPrice) {
                items.push({ productId, quantity, unitPrice });
                subtotal += quantity * unitPrice;
            }
        });

        if (items.length === 0) {
            this.showAlert('Please add at least one item to the sales order.', 'error');
            return;
        }

        // Check stock availability
        for (let item of items) {
            const product = this.data.products.find(p => p.id === item.productId);
            if (product.currentStock < item.quantity) {
                this.showAlert(`Insufficient stock for ${product.name}. Available: ${product.currentStock}, Required: ${item.quantity}`, 'error');
                return;
            }
        }

        const discount = subtotal * 0.05;
        const discountedAmount = subtotal - discount;
        const gst = discountedAmount * 0.18;
        const totalAmount = discountedAmount + gst;

        const salesOrder = {
            id: `SO${String(this.data.salesOrders.length + 1).padStart(3, '0')}`,
            soNumber: document.getElementById('soNumber').value,
            customer: document.getElementById('soCustomer').value,
            date: document.getElementById('soDate').value,
            deliveryDate: document.getElementById('soDeliveryDate').value,
            status: 'Processing',
            items: items,
            subtotal: subtotal,
            discount: discount,
            gst: gst,
            totalAmount: totalAmount
        };

        // Reduce stock for each item
        items.forEach(item => {
            const product = this.data.products.find(p => p.id === item.productId);
            product.currentStock -= item.quantity;
            product.lastUpdated = new Date().toISOString().split('T')[0];
        });

        // Add stock movement records
        items.forEach(item => {
            this.data.stockMovements.push({
                id: `SM${String(this.data.stockMovements.length + 1).padStart(3, '0')}`,
                date: salesOrder.date,
                type: 'Sale',
                productId: item.productId,
                quantity: -item.quantity,
                reference: salesOrder.soNumber,
                notes: `Sold to ${this.getCustomerName(salesOrder.customer)}`
            });
        });

        this.data.salesOrders.push(salesOrder);

        // Save to localStorage immediately
        this.saveDataToStorage();

        this.closeModal('salesModal');
        this.loadSales();
        this.loadInventory();
        this.updateDashboard();
        this.showAlert('Sales order created successfully!', 'success');
    }

    adjustStock() {
        const productId = document.getElementById('stockProduct').value;
        const adjustmentType = document.getElementById('adjustmentType').value;
        const quantity = parseInt(document.getElementById('adjustmentQuantity').value);
        const reason = document.getElementById('adjustmentReason').value;

        if (!productId || !adjustmentType || !quantity) {
            this.showAlert('Please fill all required fields.', 'error');
            return;
        }

        const product = this.data.products.find(p => p.id === productId);
        if (!product) {
            this.showAlert('Product not found.', 'error');
            return;
        }

        const oldStock = product.currentStock;
        let newStock = oldStock;
        let actualQuantityChange = 0;

        switch (adjustmentType) {
            case 'add':
                newStock = oldStock + quantity;
                actualQuantityChange = quantity;
                break;
            case 'remove':
                newStock = Math.max(0, oldStock - quantity);
                actualQuantityChange = newStock - oldStock;
                break;
            case 'set':
                newStock = quantity;
                actualQuantityChange = newStock - oldStock;
                break;
        }

        product.currentStock = newStock;
        product.lastUpdated = new Date().toISOString().split('T')[0];

        // Add stock movement record
        this.data.stockMovements.push({
            id: `SM${String(this.data.stockMovements.length + 1).padStart(3, '0')}`,
            date: new Date().toISOString().split('T')[0],
            type: 'Adjustment',
            productId: productId,
            quantity: actualQuantityChange,
            reference: `ADJ-${String(this.data.stockMovements.filter(sm => sm.type === 'Adjustment').length + 1).padStart(3, '0')}`,
            notes: reason || 'Stock adjustment'
        });

        // Handle optional override for total inventory value
        const overrideInput = document.getElementById('inventoryValueOverride');
        if (overrideInput) {
            const raw = overrideInput.value;
            if (raw === '' || raw === null) {
                // Clear override when input is empty
                this.data.inventoryTotalValueOverride = null;
                this.saveInventoryOverrideToStorage(null);
            } else {
                const val = parseFloat(raw);
                if (!Number.isNaN(val) && val >= 0) {
                    this.data.inventoryTotalValueOverride = val;
                    this.saveInventoryOverrideToStorage(val);
                }
            }
        }

        // Save to localStorage immediately
        this.saveDataToStorage();

        this.closeModal('stockModal');
        this.loadInventory();
        this.updateDashboard();
        this.showAlert('Stock adjusted successfully!', 'success');
    }

    saveInventoryItem() {
        console.log('saveInventoryItem() called');
        const form = document.getElementById('addInventoryForm');
        if (!form) {
            this.showAlert('Add Inventory form not found.', 'error');
            return;
        }

        const date = (form.querySelector('#invDate')?.value || '').toString().trim();
        const productType = (form.querySelector('#invProductType')?.value || '').toString().trim();
        const reelNo = (form.querySelector('#invReelNo')?.value || '').toString().trim();
        const size = (form.querySelector('#invSize')?.value || '').toString().trim();
        const bf = (form.querySelector('#invBF')?.value || '').toString().trim();

        const gsmRaw = (form.querySelector('#invGSM')?.value || '').toString().trim();
        const unitRaw = (form.querySelector('#invUnitValue')?.value || '').toString().trim();
        const stockRaw = (form.querySelector('#invStock')?.value || '').toString().trim();

        // Normalize numeric strings (remove commas/spaces)
        const gsm = Number(gsmRaw.replace(/[^0-9.-]/g, ''));
        const unitValue = Number(unitRaw.replace(/[^0-9.-]/g, ''));
        const stock = Number(stockRaw.replace(/[^0-9.-]/g, ''));
        const totalValue = (Number.isFinite(unitValue) && Number.isFinite(stock)) ? unitValue * stock : 0;

        // Debug log raw values
        console.log('AddInventory values:', { date, productType, reelNo, size, bf, gsmRaw, unitRaw, stockRaw, gsm, unitValue, stock, totalValue });

        // Per-field validation with clear messages (allow 0 numeric values)
        const missing = [];
        if (!date) missing.push('Date');
        if (!productType) missing.push('Product Type');
        if (!reelNo) missing.push('Reel No');
        if (!size) missing.push('Size');
        if (!bf) missing.push('BF');
        if (!Number.isFinite(gsm)) missing.push('GSM');
        if (!Number.isFinite(unitValue)) missing.push('Unit Value');
        if (!Number.isFinite(stock)) missing.push('Stock');

        if (missing.length > 0) {
            console.warn('Missing fields in Add Inventory form:', missing);
            this.showAlert('Please fill required fields: ' + missing.join(', '), 'error');
            return;
        }

        // Create new product entry
        const newProduct = {
            id: `P${String(this.data.products.length + 1).padStart(3, '0')}`,
            sku: reelNo,
            name: `${productType} Reel ${size}`,
            boxStyle: productType,
            dimensions: size,
            fluteType: bf,
            gsm: gsm,
            color: productType === 'NATURAL' ? 'Natural' : 'Golden',
            unitPrice: unitValue * 1.2, // Set selling price 20% higher
            costPrice: unitValue,
            minStock: 100,
            currentStock: stock,
            location: 'A1',
            lastUpdated: date
        };

    this.data.products.push(newProduct);
    console.log('New product added:', newProduct);

        // Add stock movement record
        this.data.stockMovements.push({
            id: `SM${String(this.data.stockMovements.length + 1).padStart(3, '0')}`,
            date: date,
            type: 'Purchase',
            productId: newProduct.id,
            quantity: stock,
            reference: `INV-${reelNo}`,
            notes: `New inventory item added`
        });

        // Save to localStorage immediately
        this.saveDataToStorage();

        this.closeModal('addInventoryModal');
        this.loadInventory();
        this.loadProducts();
        this.updateDashboard();
        this.showAlert('Inventory item added successfully!', 'success');
    }

    // CRUD operations
    editProduct(productId) {
        // Open modal populated from data first
        this.openProductModal(productId);

        // Then prefer values shown in the inventory table row (if present) to populate modal fields
        try {
            const tr = document.querySelector(`#inventoryTable tbody tr[data-product-id="${productId}"]`);
            const product = this.data.products.find(p => p.id === productId) || {};
            if (tr) {
                const cells = tr.querySelectorAll('td');
                // Table layout for inventory rows: 0=date,1=boxStyle,2=sku,3=dimensions,4=fluteType,5=gsm,6=currentStock,7=status,8=totalValue,9=actions
                const sku = (cells[2]?.textContent || product.sku || '').trim();
                const boxStyle = (cells[1]?.textContent || product.boxStyle || '').trim();
                const dimensions = (cells[3]?.textContent || product.dimensions || '').trim().replace(/"/g, '');
                const fluteType = (cells[4]?.textContent || product.fluteType || '').trim();
                const gsm = parseInt((cells[5]?.textContent || product.gsm || '0').toString().replace(/[^0-9]/g, '')) || 0;
                const currentStock = parseInt((cells[6]?.textContent || product.currentStock || '0').toString().replace(/[^0-9]/g, '')) || 0;
                // totalValue cell contains currency like '₹6,539' — parse numeric
                const totalValueRaw = (cells[8]?.textContent || '').toString().replace(/[₹,\s]/g, '');
                const totalValue = parseFloat(totalValueRaw) || 0;

                // Compute unit cost from totalValue / currentStock when possible
                const computedUnitCost = currentStock > 0 ? (totalValue / currentStock) : (product.costPrice || 0);

                // Set modal inputs (override values provided by openProductModal)
                const skuEl = document.getElementById('productSku'); if (skuEl) skuEl.value = sku;
                const boxStyleEl = document.getElementById('productBoxStyle'); if (boxStyleEl) boxStyleEl.value = boxStyle;
                const dimEl = document.getElementById('productDimensions'); if (dimEl) dimEl.value = dimensions;
                const fluteEl = document.getElementById('productFluteType'); if (fluteEl) fluteEl.value = fluteType;
                const gsmEl = document.getElementById('productGsm'); if (gsmEl) gsmEl.value = gsm;
                const stockEl = document.getElementById('productCurrentStock'); if (stockEl) stockEl.value = currentStock;

                // Set cost price to computed unit cost if table gave us a total; otherwise keep existing
                const costEl = document.getElementById('productCostPrice');
                if (costEl) {
                    if (totalValue > 0 && currentStock > 0) {
                        costEl.value = computedUnitCost.toFixed(2);
                    } else if (product.costPrice !== undefined) {
                        costEl.value = product.costPrice;
                    }
                }

                // Update computed total display
                const computedEl = document.getElementById('productComputedTotal');
                if (computedEl) computedEl.textContent = `₹${((parseFloat(costEl?.value) || 0) * (parseInt(stockEl?.value) || 0)).toLocaleString('en-IN')}`;
            }
        } catch (err) {
            // fallback to data-driven modal values
            console.warn('Could not populate modal from table row, using internal data.', err);
        }
    }

    deleteProduct(productId) {
        if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
            this.data.products = this.data.products.filter(p => p.id !== productId);

            // Save to localStorage immediately
            this.saveDataToStorage();

            this.loadProducts();
            this.loadInventory();
            this.updateDashboard();
            this.showAlert('Product deleted successfully!', 'success');
        }
    }

    viewProduct(productId) {
        const product = this.data.products.find(p => p.id === productId);
        if (product) {
            const supplier = this.getSupplierName(product.supplier);
            const totalValue = product.currentStock * product.costPrice;
            
            alert(`Product Details:\n\nSKU: ${product.sku}\nName: ${product.name}\nBox Style: ${product.boxStyle}\nDimensions: ${product.dimensions}\"\nFlute Type: ${product.fluteType}\nGSM: ${product.gsm}\nColor: ${product.color}\nSupplier: ${supplier}\nUnit Price: ₹${product.unitPrice.toFixed(2)}\nCost Price: ₹${product.costPrice.toFixed(2)}\nCurrent Stock: ${product.currentStock}\nMin Stock: ${product.minStock}\nLocation: ${product.location || 'Not specified'}\nTotal Value: ₹${totalValue.toLocaleString('en-IN')}\nLast Updated: ${this.formatDateForDisplay(product.lastUpdated)}`);
        }
    }

    receivePurchaseOrder(orderId) {
        const order = this.data.purchaseOrders.find(o => o.id === orderId);
        if (order && order.status === 'Pending') {
            // Update stock for each item
            order.items.forEach(item => {
                const product = this.data.products.find(p => p.id === item.productId);
                if (product) {
                    product.currentStock += item.quantity;
                    product.lastUpdated = new Date().toISOString().split('T')[0];

                    // Add stock movement record
                    this.data.stockMovements.push({
                        id: `SM${String(this.data.stockMovements.length + 1).padStart(3, '0')}`,
                        date: new Date().toISOString().split('T')[0],
                        type: 'Purchase',
                        productId: item.productId,
                        quantity: item.quantity,
                        reference: order.poNumber,
                        notes: `Received from ${this.getSupplierName(order.supplier)}`
                    });
                }
            });

            order.status = 'Received';

            // Save to localStorage immediately
            this.saveDataToStorage();

            this.loadPurchases();
            this.loadInventory();
            this.updateDashboard();
            this.showAlert('Purchase order received successfully!', 'success');
        }
    }

    shipSalesOrder(orderId) {
        const order = this.data.salesOrders.find(o => o.id === orderId);
        if (order && order.status === 'Processing') {
            order.status = 'Shipped';

            // Save to localStorage immediately
            this.saveDataToStorage();

            this.loadSales();
            this.updateDashboard();
            this.showAlert('Sales order shipped successfully!', 'success');
        }
    }

    viewPurchaseOrder(orderId) {
        const order = this.data.purchaseOrders.find(o => o.id === orderId);
        if (order) {
            let details = `Purchase Order Details:\n\nPO Number: ${order.poNumber}\nSupplier: ${this.getSupplierName(order.supplier)}\nDate: ${new Date(order.date).toLocaleDateString()}\nDelivery Date: ${order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : 'Not specified'}\nStatus: ${order.status}\nSubtotal: ₹${order.subtotal.toLocaleString('en-IN')}\nGST: ₹${order.gst.toLocaleString('en-IN')}\nTotal: ₹${order.totalAmount.toLocaleString('en-IN')}\n\nItems:\n`;
            
            if (order.items) {
                order.items.forEach(item => {
                    const product = this.data.products.find(p => p.id === item.productId);
                    details += `• ${product?.name || 'Unknown Product'} (${product?.sku || ''})\n  Quantity: ${item.quantity}, Unit Price: ₹${item.unitPrice.toFixed(2)}, Total: ₹${(item.quantity * item.unitPrice).toLocaleString('en-IN')}\n\n`;
                });
            }
            
            alert(details);
        }
    }

    viewSalesOrder(orderId) {
        const order = this.data.salesOrders.find(o => o.id === orderId);
        if (order) {
            let details = `Sales Order Details:\n\nSO Number: ${order.soNumber}\nCustomer: ${this.getCustomerName(order.customer)}\nDate: ${new Date(order.date).toLocaleDateString()}\nDelivery Date: ${order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : 'Not specified'}\nStatus: ${order.status}\nSubtotal: ₹${order.subtotal.toLocaleString('en-IN')}\nDiscount: ₹${order.discount.toLocaleString('en-IN')}\nGST: ₹${order.gst.toLocaleString('en-IN')}\nTotal: ₹${order.totalAmount.toLocaleString('en-IN')}\n\nItems:\n`;
            
            if (order.items) {
                order.items.forEach(item => {
                    const product = this.data.products.find(p => p.id === item.productId);
                    details += `• ${product?.name || 'Unknown Product'} (${product?.sku || ''})\n  Quantity: ${item.quantity}, Unit Price: ₹${item.unitPrice.toFixed(2)}, Total: ₹${(item.quantity * item.unitPrice).toLocaleString('en-IN')}\n\n`;
                });
            }
            
            alert(details);
        }
    }

    viewInventoryDetails(productId) {
        const product = this.data.products.find(p => p.id === productId);
        if (product) {
            const supplier = this.getSupplierName(product.supplier);
            const totalValue = product.currentStock * product.costPrice;
            const status = this.getStockStatus(product);
            
            // Get recent stock movements for this product
            const recentMovements = this.data.stockMovements
                .filter(sm => sm.productId === productId)
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 5);
            
            let movementDetails = '';
            if (recentMovements.length > 0) {
                movementDetails = '\n\nRecent Stock Movements:\n';
                recentMovements.forEach(movement => {
                    movementDetails += `• ${new Date(movement.date).toLocaleDateString()} - ${movement.type}: ${movement.quantity > 0 ? '+' : ''}${movement.quantity} (${movement.reference})\n`;
                });
            }
            
            alert(`Inventory Details:\n\nProduct: ${product.name}\nSKU: ${product.sku}\nLocation: ${product.location || 'Not specified'}\nCurrent Stock: ${product.currentStock}\nMinimum Stock: ${product.minStock}\nUnit Cost: ₹${product.costPrice.toFixed(2)}\nTotal Value: ₹${totalValue.toLocaleString('en-IN')}\nStatus: ${status}\nSupplier: ${supplier}\nLast Updated: ${this.formatDateForDisplay(product.lastUpdated)}${movementDetails}`);
        }
    }

    quickStockAdjust(productId) {
        // Pre-select the product in stock modal
        this.openStockModal();
        document.getElementById('stockProduct').value = productId;
        
        const product = this.data.products.find(p => p.id === productId);
        if (product) {
            document.getElementById('currentStockDisplay').textContent = product.currentStock;
        }
    }

    // Filtering and searching
    filterTable(tableId, searchTerm, section) {
        const table = document.getElementById(tableId);
        if (!table) return;
        
        const rows = table.querySelectorAll('tbody tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            const matches = text.includes(searchTerm.toLowerCase());
            row.style.display = matches ? '' : 'none';
        });
        
        // Update count
        const visibleRows = Array.from(rows).filter(row => row.style.display !== 'none');
        this.updateFilterCount(section, visibleRows.length);
    }

    filterByCategory(tableId, category, field) {
        if (!category) {
            this.loadProducts(); // Reload all products
            return;
        }
        
        const tbody = document.querySelector(`#${tableId} tbody`);
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        const filteredProducts = this.data.products.filter(product => product[field] === category);
        
        filteredProducts.forEach(product => {
            const supplier = this.getSupplierName(product.supplier);
            const status = this.getStockStatus(product);
            const statusClass = this.getStockStatusClass(product);

            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${product.sku}</strong></td>
                <td>${product.name}</td>
                <td>${product.boxStyle}</td>
                <td>${product.dimensions}"</td>
                <td>${product.fluteType}</td>
                <td>${product.gsm}</td>
                <td>${product.color}</td>
                <td class="text-right">₹${product.unitPrice.toFixed(2)}</td>
                <td class="text-right">${product.currentStock.toLocaleString()}</td>
                <td><span class="status-badge ${statusClass}">${status}</span></td>
                <td class="text-nowrap">
                    <button class="action-btn view" onclick="app.viewProduct('${product.id}')">View</button>
                    <button class="action-btn edit" onclick="app.editProduct('${product.id}')">Edit</button>
                    <button class="action-btn delete" onclick="app.deleteProduct('${product.id}')">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });
        
        document.getElementById('productCount').textContent = `${filteredProducts.length} products`;
    }

    filterByCategoryInventory(tableId, category) {
        if (!category) {
            this.loadInventory(); // Reload all inventory
            return;
        }

        const tbody = document.querySelector(`#${tableId} tbody`);
        if (!tbody) return;

        tbody.innerHTML = '';

        const filteredProducts = this.data.products.filter(product => product.boxStyle === category);

        filteredProducts.forEach(product => {
            const totalValue = product.currentStock * product.costPrice;
            const status = this.getStockStatus(product);
            const statusClass = this.getStockStatusClass(product);

            const row = document.createElement('tr');
            row.dataset.productId = product.id;
            row.innerHTML = `
                <td>${this.formatDateForDisplay(product.lastUpdated)}</td>
                <td>${product.boxStyle}</td>
                <td>${product.sku}</td>
                <td class="text-right">${product.dimensions}</td>
                <td class="text-right">${product.fluteType}</td>
                <td class="text-right">${product.gsm}</td>
                <td class="text-right">${product.currentStock.toLocaleString()}</td>
                <td><span class="status-badge ${statusClass}">${status}</span></td>
                <td class="text-right">₹${totalValue.toLocaleString('en-IN')}</td>
                <td class="text-nowrap">
                    <button class="action-btn edit" onclick="app.openInventoryEditModal('${product.id}')">Edit</button>
                    <button class="action-btn delete" onclick="app.deleteProduct('${product.id}')">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });

        document.getElementById('inventoryCount').textContent = `${filteredProducts.length} items`;
    }

    filterByStatus(tableId, status, section) {
        if (!status) {
            if (section === 'purchases') {
                this.loadPurchases();
            } else if (section === 'sales') {
                this.loadSales();
            }
            return;
        }
        
        const tbody = document.querySelector(`#${tableId} tbody`);
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        let filteredOrders = [];
        if (section === 'purchases') {
            filteredOrders = this.data.purchaseOrders.filter(order => order.status === status);
            
            filteredOrders.forEach(order => {
                const supplier = this.getSupplierName(order.supplier);
                const statusClass = this.getOrderStatusClass(order.status);
                const itemCount = order.items ? order.items.length : 0;

                const row = document.createElement('tr');
                row.innerHTML = `
                    <td><strong>${order.poNumber}</strong></td>
                    <td>${supplier}</td>
                    <td>${new Date(order.date).toLocaleDateString()}</td>
                    <td>${order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : '-'}</td>
                    <td class="text-right">₹${order.totalAmount.toLocaleString('en-IN')}</td>
                    <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                    <td class="text-center">${itemCount}</td>
                    <td class="text-nowrap">
                        <button class="action-btn view" onclick="app.viewPurchaseOrder('${order.id}')">View</button>
                        ${order.status === 'Pending' ? `<button class="action-btn edit" onclick="app.receivePurchaseOrder('${order.id}')">Receive</button>` : ''}
                    </td>
                `;
                tbody.appendChild(row);
            });
            
            document.getElementById('purchaseCount').textContent = `${filteredOrders.length} orders`;
            
        } else if (section === 'sales') {
            filteredOrders = this.data.salesOrders.filter(order => order.status === status);
            
            filteredOrders.forEach(order => {
                const customer = this.getCustomerName(order.customer);
                const statusClass = this.getOrderStatusClass(order.status);

                const row = document.createElement('tr');
                row.innerHTML = `
                    <td><strong>${order.soNumber}</strong></td>
                    <td>${customer}</td>
                    <td>${new Date(order.date).toLocaleDateString()}</td>
                    <td>${order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : '-'}</td>
                    <td class="text-right">₹${order.subtotal.toLocaleString('en-IN')}</td>
                    <td class="text-right">₹${order.gst.toLocaleString('en-IN')}</td>
                    <td class="text-right">₹${order.totalAmount.toLocaleString('en-IN')}</td>
                    <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                    <td class="text-nowrap">
                        <button class="action-btn view" onclick="app.viewSalesOrder('${order.id}')">View</button>
                        ${order.status === 'Processing' ? `<button class="action-btn edit" onclick="app.shipSalesOrder('${order.id}')">Ship</button>` : ''}
                    </td>
                `;
                tbody.appendChild(row);
            });
            
            document.getElementById('salesCount').textContent = `${filteredOrders.length} orders`;
        }
    }

    updateFilterCount(section, count) {
        const countElements = {
            'products': 'productCount',
            'inventory': 'inventoryCount',
            'purchases': 'purchaseCount',
            'sales': 'salesCount'
        };
        
        const elementId = countElements[section];
        if (elementId) {
            const element = document.getElementById(elementId);
            if (element) {
                const suffix = section === 'products' ? 'products' : 
                             section === 'inventory' ? 'items' : 'orders';
                element.textContent = `${count} ${suffix}`;
            }
        }
    }

    // Utility functions
    getSupplierName(supplierId) {
        const supplier = this.data.suppliers.find(s => s.id === supplierId);
        return supplier ? supplier.name : 'Unknown Supplier';
    }

    getCustomerName(customerId) {
        const customer = this.data.customers.find(c => c.id === customerId);
        return customer ? customer.name : 'Unknown Customer';
    }

    getProductName(productId) {
        const product = this.data.products.find(p => p.id === productId);
        return product ? product.name : 'Unknown Product';
    }

    getStockStatus(product) {
        if (product.currentStock === 0) return 'Out of Stock';
        if (product.currentStock < 20) return 'Low Stock';
        return 'In Stock';
    }

    getStockStatusClass(product) {
        if (product.currentStock === 0) return 'error';
        if (product.currentStock <= product.minStock) return 'warning';
        return 'success';
    }

    getOrderStatusClass(status) {
        switch (status) {
            case 'Delivered':
            case 'Received':
                return 'success';
            case 'Pending':
                return 'warning';
            case 'Processing':
            case 'Shipped':
            case 'Partial':
                return 'info';
            default:
                return 'info';
        }
    }

    // Report calculations
    getTopCustomer() {
        const customerSales = {};
        this.data.salesOrders.forEach(order => {
            if (!customerSales[order.customer]) {
                customerSales[order.customer] = 0;
            }
            customerSales[order.customer] += order.totalAmount;
        });
        
        const topCustomerId = Object.keys(customerSales).reduce((a, b) => 
            customerSales[a] > customerSales[b] ? a : b, null);
        
        return topCustomerId ? this.getCustomerName(topCustomerId) : null;
    }

    getTopSupplier() {
        const supplierPurchases = {};
        this.data.purchaseOrders.forEach(order => {
            if (!supplierPurchases[order.supplier]) {
                supplierPurchases[order.supplier] = 0;
            }
            supplierPurchases[order.supplier] += order.totalAmount;
        });
        
        const topSupplierId = Object.keys(supplierPurchases).reduce((a, b) => 
            supplierPurchases[a] > supplierPurchases[b] ? a : b, null);
        
        return topSupplierId ? this.getSupplierName(topSupplierId) : null;
    }

    calculateStockTurns() {
        const totalSales = this.data.salesOrders.reduce((sum, order) => sum + order.totalAmount, 0);
        const avgInventoryValue = this.data.products.reduce((sum, product) => 
            sum + (product.currentStock * product.costPrice), 0);
        
        return avgInventoryValue > 0 ? totalSales / avgInventoryValue : 0;
    }

    calculateDeadStock() {
        // Products with no movement in last 3 months (simulated)
        const deadStockProducts = this.data.products.filter(product => 
            product.currentStock > 0 && Math.random() < 0.1); // 10% chance for demo
        
        return deadStockProducts.reduce((sum, product) => 
            sum + (product.currentStock * product.costPrice), 0);
    }

    calculateGrossProfit() {
        let totalRevenue = 0;
        let totalCost = 0;
        
        this.data.salesOrders.forEach(order => {
            totalRevenue += order.totalAmount;
            if (order.items) {
                order.items.forEach(item => {
                    const product = this.data.products.find(p => p.id === item.productId);
                    if (product) {
                        totalCost += item.quantity * product.costPrice;
                    }
                });
            }
        });
        
        return totalRevenue - totalCost;
    }

    calculateCOGS() {
        let totalCost = 0;
        
        this.data.salesOrders.forEach(order => {
            if (order.items) {
                order.items.forEach(item => {
                    const product = this.data.products.find(p => p.id === item.productId);
                    if (product) {
                        totalCost += item.quantity * product.costPrice;
                    }
                });
            }
        });
        
        return totalCost;
    }

    // Additional features
    generateReorderReport() {
        const lowStockProducts = this.data.products.filter(p => p.currentStock <= p.minStock);
        
        if (lowStockProducts.length === 0) {
            this.showAlert('No items require reordering at this time.', 'info');
            return;
        }
        
        let report = 'REORDER REPORT\n' + '='.repeat(50) + '\n\n';
        report += `Generated on: ${new Date().toLocaleString()}\n`;
        report += `Items requiring reorder: ${lowStockProducts.length}\n\n`;
        
        lowStockProducts.forEach(product => {
            const supplier = this.getSupplierName(product.supplier);
            const reorderQty = Math.max(product.minStock * 2, 100); // Suggest 2x min stock or 100, whichever is higher
            
            report += `${product.sku} - ${product.name}\n`;
            report += `  Current Stock: ${product.currentStock}\n`;
            report += `  Minimum Stock: ${product.minStock}\n`;
            report += `  Suggested Reorder Qty: ${reorderQty}\n`;
            report += `  Supplier: ${supplier}\n`;
            report += `  Unit Cost: ₹${product.costPrice.toFixed(2)}\n`;
            report += `  Estimated Cost: ₹${(reorderQty * product.costPrice).toLocaleString('en-IN')}\n\n`;
        });
        
        const totalEstimatedCost = lowStockProducts.reduce((sum, product) => {
            const reorderQty = Math.max(product.minStock * 2, 100);
            return sum + (reorderQty * product.costPrice);
        }, 0);
        
        report += `TOTAL ESTIMATED REORDER COST: ₹${totalEstimatedCost.toLocaleString('en-IN')}`;
        
        // Create and download the report
        this.downloadReport('Reorder_Report.txt', report);
        this.showAlert('Reorder report generated and downloaded!', 'success');
    }

    showSuppliersList() {
        let supplierList = 'SUPPLIER DIRECTORY\n' + '='.repeat(50) + '\n\n';
        
        this.data.suppliers.forEach(supplier => {
            const purchaseCount = this.data.purchaseOrders.filter(po => po.supplier === supplier.id).length;
            const totalPurchases = this.data.purchaseOrders
                .filter(po => po.supplier === supplier.id)
                .reduce((sum, po) => sum + po.totalAmount, 0);
            
            supplierList += `${supplier.name}\n`;
            supplierList += `Contact: ${supplier.contact}\n`;
            supplierList += `Phone: ${supplier.phone}\n`;
            supplierList += `Email: ${supplier.email}\n`;
            supplierList += `GST: ${supplier.gst}\n`;
            supplierList += `Payment Terms: ${supplier.paymentTerms}\n`;
            supplierList += `Total Orders: ${purchaseCount}\n`;
            supplierList += `Total Purchase Value: ₹${totalPurchases.toLocaleString('en-IN')}\n`;
            supplierList += `Address: ${supplier.address}\n\n`;
        });
        
        alert(supplierList);
    }

    showCustomersList() {
        let customerList = 'CUSTOMER DIRECTORY\n' + '='.repeat(50) + '\n\n';
        
        this.data.customers.forEach(customer => {
            const orderCount = this.data.salesOrders.filter(so => so.customer === customer.id).length;
            const totalSales = this.data.salesOrders
                .filter(so => so.customer === customer.id)
                .reduce((sum, so) => sum + so.totalAmount, 0);
            
            customerList += `${customer.name}\n`;
            customerList += `Contact: ${customer.contact}\n`;
            customerList += `Phone: ${customer.phone}\n`;
            customerList += `Email: ${customer.email}\n`;
            customerList += `GST: ${customer.gst}\n`;
            customerList += `Credit Limit: ₹${customer.creditLimit.toLocaleString('en-IN')}\n`;
            customerList += `Payment Terms: ${customer.paymentTerms}\n`;
            customerList += `Total Orders: ${orderCount}\n`;
            customerList += `Total Sales Value: ₹${totalSales.toLocaleString('en-IN')}\n`;
            customerList += `Address: ${customer.address}\n\n`;
        });
        
        alert(customerList);
    }

    downloadReport(filename, content) {
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
        element.setAttribute('download', filename);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    }

    exportInventory() {
        // Get selected category from filter
        const categoryFilter = document.getElementById('categoryFilter');
        const selectedCategory = categoryFilter ? categoryFilter.value : '';

        // Filter products based on selected category
        let filteredProducts = this.data.products;
        if (selectedCategory) {
            filteredProducts = this.data.products.filter(product => product.boxStyle === selectedCategory);
        }

        // Prepare CSV data
        const headers = ['Date', 'Product Type', 'Reel No', 'Size', 'BF', 'GSM', 'Stock', 'Status', 'Total Value'];
        let csvContent = headers.join(',') + '\n';

        filteredProducts.forEach(product => {
            const totalValue = product.currentStock * product.costPrice;
            const status = this.getStockStatus(product);

            const row = [
                this.formatDateForDisplay(product.lastUpdated),
                product.boxStyle,
                product.sku,
                product.dimensions,
                product.fluteType,
                product.gsm,
                product.currentStock,
                status,
                totalValue.toFixed(2)
            ];

            csvContent += row.map(field => `"${field}"`).join(',') + '\n';
        });

        // Generate filename with category if filtered
        const categorySuffix = selectedCategory ? `_${selectedCategory.toLowerCase()}` : '';
        const filename = `inventory_export${categorySuffix}_${new Date().toISOString().split('T')[0]}.csv`;

        // Download CSV file
        this.downloadReport(filename, csvContent);
        this.showAlert(`Inventory exported successfully${selectedCategory ? ` for ${selectedCategory}` : ''}!`, 'success');
    }

    showAlert(message, type) {
        // Remove existing alerts
        const existingAlerts = document.querySelectorAll('.alert');
        existingAlerts.forEach(alert => alert.remove());
        
        // Create new alert
        const alert = document.createElement('div');
        alert.className = `alert ${type}`;
        alert.textContent = message;
        
        // Insert at the top of the main content
        const mainContent = document.querySelector('.main-content');
        mainContent.insertBefore(alert, mainContent.firstChild);
        
        // Auto-remove after 4 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 4000);
    }
    backupData() {
        const dataStr = JSON.stringify(this.data, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `boxmaster-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();

        URL.revokeObjectURL(url);
        this.showAlert('Data backup downloaded successfully!', 'success');
    }

    // Restore data from a JSON backup file
    restoreData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (evt) => {
                    try {
                        const data = JSON.parse(evt.target.result);
                        this.data = data;
                        // Save restored data to localStorage
                        this.saveDataToStorage();
                        this.showSection('dashboard');
                        this.showAlert('Data restored successfully!', 'success');
                    } catch (error) {
                        this.showAlert('Invalid backup file format.', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }

    updateLastSync() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-IN', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        document.getElementById('lastSync').textContent = timeString;
        
        // Update every minute
        setTimeout(() => this.updateLastSync(), 60000);
    }
}

// Initialize the application
const app = new BoxMasterERP();

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case '1':
                e.preventDefault();
                app.showSection('dashboard');
                break;
            case '2':
                e.preventDefault();
                app.showSection('products');
                break;
            case '3':
                e.preventDefault();
                app.showSection('inventory');
                break;
            case '4':
                e.preventDefault();
                app.showSection('purchases');
                break;
            case '5':
                e.preventDefault();
                app.showSection('sales');
                break;
            case '6':
                e.preventDefault();
                app.showSection('reports');
                break;
        }
    }
});

    // Auto-save functionality
setInterval(() => {
    // Auto-save data to localStorage
    try {
        localStorage.setItem('boxmaster-data', JSON.stringify(app.data));
    } catch (e) {
        console.warn('Failed to auto-save data:', e);
    }
}, 30000); // Every 30 seconds

console.log('BoxMaster ERP System Loaded Successfully!');
console.log('Keyboard shortcuts: Ctrl+1-6 for quick navigation');
console.log('Total Products:', app.data.products.length);
console.log('Total Suppliers:', app.data.suppliers.length);
console.log('Total Customers:', app.data.customers.length);
console.log('Total Purchase Orders:', app.data.purchaseOrders.length);
console.log('Total Sales Orders:', app.data.salesOrders.length);

// Open the popup when the "Create Invoice" button is clicked
document.getElementById('createInvoiceBtn').addEventListener('click', function() {
    document.getElementById('invoicePopup').classList.add('active');
});

// Close the popup when the close button is clicked
document.getElementById('closePopupBtn').addEventListener('click', function() {
    document.getElementById('invoicePopup').classList.remove('active');
});

// Optionally, you can handle form submission (for now, it just prevents page reload)
document.querySelector('.invoice-form').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Invoice Generated!');
    // Here you can add logic to process or send the form data.
});
