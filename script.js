// API URL - Using FakeStore API for demo
const API_URL = 'https://fakestoreapi.com/products';

// ==================== STATE PATTERN ====================
// State Pattern: Managing application states (Loading, Loaded, Error)

class AppState {
    constructor() {
        this.currentState = new LoadingState();
    }

    setState(state) {
        this.currentState = state;
    }

    render(container, content = '') {
        this.currentState.render(container, content);
    }
}

class LoadingState {
    render(container, content) {
        container.innerHTML = `
            <div class="state-message loading">
                <div class="spinner"></div>
                <p>Loading products...</p>
            </div>
        `;
    }
}

class LoadedState {
    render(container, content) {
        container.innerHTML = content;
    }
}

class ErrorState {
    render(container, content) {
        container.innerHTML = `
            <div class="state-message error">
                <p>❌ Error loading products. Please try again later.</p>
            </div>
        `;
    }
}

// ==================== FACTORY PATTERN ====================
// Factory Pattern: Creating different types of product cards and components

class CardFactory {
    static createCard(type, data) {
        switch(type) {
            case 'product':
                return new ProductCard(data);
            case 'stat':
                return new StatCard(data);
            case 'table-row':
                return new TableRowCard(data);
            default:
                throw new Error('Unknown card type');
        }
    }
}

class ProductCard {
    constructor(product) {
        this.product = product;
    }

    render() {
        return `
            <div class="product-card">
                <img src="${this.product.image}" alt="${this.product.title}">
                <h3>${this.product.title}</h3>
                <p class="category">${this.product.category}</p>
                <p class="product-price">$${this.product.price}</p>
                <button class="btn-add-cart">Add to Cart</button>
            </div>
        `;
    }
}

class StatCard {
    constructor(stat) {
        this.stat = stat;
    }

    render() {
        return `
            <div class="stat-card">
                <h3>${this.stat.label}</h3>
                <p class="stat-number">${this.stat.value}</p>
            </div>
        `;
    }
}

class TableRowCard {
    constructor(product) {
        this.product = product;
    }

    render() {
        return `
            <tr>
                <td>${this.product.id}</td>
                <td>${this.product.title.substring(0, 50)}...</td>
                <td>${this.product.category}</td>
                <td>$${this.product.price}</td>
            </tr>
        `;
    }
}

// ==================== API SERVICE ====================

class ProductService {
    static async fetchProducts() {
        try {
            const response = await fetch(API_URL);
            const products = await response.json();
            return products;
        } catch (error) {
            console.error('Error fetching products:', error);
            throw error;
        }
    }
}

// ==================== VIEW CONTROLLERS ====================

class HomePageController {
    constructor() {
        this.appState = new AppState();
        this.container = document.getElementById('products');
    }

    async init() {
        if (!this.container) return;

        // Set to loading state
        this.appState.setState(new LoadingState());
        this.appState.render(this.container);

        try {
            // Fetch products
            const products = await ProductService.fetchProducts();
            
            // Use Factory Pattern to create product cards
            const productCards = products.map(product => 
                CardFactory.createCard('product', product).render()
            ).join('');

            // Set to loaded state and render
            this.appState.setState(new LoadedState());
            this.appState.render(this.container, productCards);

        } catch (error) {
            // Set to error state
            this.appState.setState(new ErrorState());
            this.appState.render(this.container);
        }
    }
}

class DashboardController {
    constructor() {
        this.appState = new AppState();
        this.statsContainer = document.getElementById('dashboard-stats');
        this.productsContainer = document.getElementById('dashboard-products');
    }

    async init() {
        if (!this.statsContainer || !this.productsContainer) return;

        // Set to loading state
        this.appState.setState(new LoadingState());
        this.appState.render(this.statsContainer);
        this.appState.render(this.productsContainer);

        try {
            // Fetch products
            const products = await ProductService.fetchProducts();
            
            // Calculate statistics
            const totalProducts = products.length;
            const categories = [...new Set(products.map(p => p.category))];
            const totalCategories = categories.length;
            const avgPrice = products.reduce((sum, p) => sum + p.price, 0) / totalProducts;

            // Use Factory Pattern to create stat cards
            const statCards = [
                { label: 'Total Products', value: totalProducts },
                { label: 'Categories', value: totalCategories },
                { label: 'Average Price', value: `$${avgPrice.toFixed(2)}` }
            ].map(stat => 
                CardFactory.createCard('stat', stat).render()
            ).join('');

            // Use Factory Pattern to create table rows
            const tableRows = products.slice(0, 10).map(product => 
                CardFactory.createCard('table-row', product).render()
            ).join('');

            const tableHTML = `
                <table class="product-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRows}
                    </tbody>
                </table>
            `;

            // Set to loaded state and render
            this.appState.setState(new LoadedState());
            this.appState.render(this.statsContainer, statCards);
            this.appState.render(this.productsContainer, tableHTML);

        } catch (error) {
            // Set to error state
            this.appState.setState(new ErrorState());
            this.appState.render(this.statsContainer);
            this.appState.render(this.productsContainer);
        }
    }
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Homepage
    if (document.getElementById('products')) {
        const homePage = new HomePageController();
        homePage.init();
    }
    
    // Initialize Dashboard
    if (document.getElementById('dashboard-stats')) {
        const dashboard = new DashboardController();
        dashboard.init();
    }
});
