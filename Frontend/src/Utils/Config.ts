class Config {

    public port = +(process.env.REACT_APP_API_PORT || 3002)
    public baseUrl = process.env.REACT_APP_API_URL || `http://localhost:${this.port}/api`
    public uploadsUrl = process.env.REACT_APP_UPLOADS_URL || `http://localhost:${this.port}/uploads`

    // Customer APIs
    public getAllCustomresUrl = `${this.baseUrl}/customers/:userId`
    public getOneCustomerUrl = `${this.baseUrl}/customer/:customerId`
    public addCustomerUrl = `${this.baseUrl}/customer/:userId`
    public updateCustomerUrl = `${this.baseUrl}/customer/:customerId`
    public deleteCustomerUrl = `${this.baseUrl}/customer/:customerId`

    // Payment APIs
    public getPaymentsByCustomerId = `${this.baseUrl}/customer/:customerId/payments`
    public addPaymentToCustomer = `${this.baseUrl}/customer/:customerId/payment`

    // Expense APIs
    public addExpenseToCustomer = `${this.baseUrl}/customer/:customerId/expense`

    // Balance & Reports APIs
    public fetchBalancePerMonth = `${this.baseUrl}/customer/:userId/month-balance`
    public fetchBalancePerYear = `${this.baseUrl}/customer/:userId/year-balance`

    // Document APIs
    public addDocumentToCustomer = `${this.baseUrl}/customer/:customerId/upload`
    public getDocumentsByCustomerId = `${this.baseUrl}/customer/:customerId/documents`
    public deleteDocumentUrl = `${this.baseUrl}/customer/:customerId/document/:documentId`

    // Customer Follow APIs
    public addFollowedCust = `${this.baseUrl}/addFollowedCust`
    public removeFollowedCust = `${this.baseUrl}/removeFollowedCust`
    public getCustInFollow = `${this.baseUrl}/getCustInFollow`

    // Authentication APIs
    public registerUrl = `${this.baseUrl}/auth/register`
    public loginUrl = `${this.baseUrl}/auth/login`
    public changePasswordUrl = `${this.baseUrl}/auth/change-password`
    public logoutUrl = `${this.baseUrl}/auth/logout`
    public refreshTokenUrl = `${this.baseUrl}/auth/refresh-token`

    // Supplier Management APIs
    public supplierDebtsUrl = `${this.baseUrl}/supplier-debts`
    public updateSupplierDebtUrl = `${this.baseUrl}/supplier-debts/:id`
    public deleteSupplierDebtUrl = `${this.baseUrl}/supplier-debts/:id`
    public markSupplierDebtAsPaidUrl = `${this.baseUrl}/supplier-debts/:id/mark-paid`
    
    // Suppliers APIs
    public suppliersUrl = `${this.baseUrl}/suppliers`
    public updateSupplierUrl = `${this.baseUrl}/suppliers/:id`
    public deleteSupplierUrl = `${this.baseUrl}/suppliers/:id`
    public searchSuppliersUrl = `${this.baseUrl}/suppliers/search`
    
    // Sticky Notes APIs
    public stickyNotesUrl = `${this.baseUrl}/sticky-notes`
    public createNewStickyNoteUrl = `${this.baseUrl}/sticky-notes/create-new`
    public updateStickyNoteUrl = `${this.baseUrl}/sticky-notes/:id`
    public updateStickyNoteContentUrl = `${this.baseUrl}/sticky-notes/:id/content`
    public updateStickyNotePositionUrl = `${this.baseUrl}/sticky-notes/:id/position`
    public updateStickyNoteSizeUrl = `${this.baseUrl}/sticky-notes/:id/size`
    public updateStickyNoteColorUrl = `${this.baseUrl}/sticky-notes/:id/color`
    public deleteStickyNoteUrl = `${this.baseUrl}/sticky-notes/:id`

    // Client Routes - for navigation
    public routes = {
        // Authentication
        login: '/auth/login',
        register: '/auth/register',
        logout: '/auth/logout',
        changePassword: '/auth/change-password',
        
        // Main areas
        dashboard: '/dashboard',
        customers: '/customers',
        suppliers: '/suppliers',
        reports: '/reports',
        notes: '/notes',
        
        // Customer specific
        customerNew: '/customers/new',
        customerView: (customerId: number) => `/customers/${customerId}`,
        customerEdit: (customerId: number) => `/customers/${customerId}/edit`,
        
        // Reports
        balanceReport: '/reports/balance'
    }
}

const appConfig = new Config() 

export default appConfig
