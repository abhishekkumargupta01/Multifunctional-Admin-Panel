import { Product, Order, Customer, DashboardStats } from '@/types';

// Let's create an in-memory storage that lasts as long as the server runs.
// On hot-reloads it might reset, but it's perfect for mock API testing.
class MockDatabase {
  private products: Product[] = [
    {
      id: 'prod-1',
      name: 'AcousticMax Wireless Headphones',
      description: 'High-fidelity audio with hybrid active noise cancellation, 40 hours battery life, and memory foam earcups.',
      price: 249.99,
      category: 'Audio',
      stock: 42,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&h=400&q=80',
      status: 'active',
      createdAt: '2026-06-15T10:30:00Z',
    },
    {
      id: 'prod-2',
      name: 'ClickPro Mechanical Keyboard',
      description: 'Custom hot-swappable mechanical switches, RGB backlighting, aluminum frame, and wireless connectivity.',
      price: 139.99,
      category: 'Peripherals',
      stock: 18,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=400&h=400&q=80',
      status: 'active',
      createdAt: '2026-06-20T14:15:00Z',
    },
    {
      id: 'prod-3',
      name: 'Optima 34" Curved Monitor',
      description: 'UltraWide WQHD display with 144Hz refresh rate, HDR400, and fully adjustable ergonomic stand.',
      price: 499.99,
      category: 'Displays',
      stock: 7,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&h=400&q=80',
      status: 'active',
      createdAt: '2026-06-22T08:00:00Z',
    },
    {
      id: 'prod-4',
      name: 'FitTrack Activist Smartwatch',
      description: 'Heart rate tracking, GPS integration, blood oxygen monitoring, and 5 ATM water resistance.',
      price: 89.99,
      category: 'Wearables',
      stock: 0,
      image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=400&h=400&q=80',
      status: 'draft',
      createdAt: '2026-06-28T16:45:00Z',
    },
    {
      id: 'prod-5',
      name: 'Nomad Leather Backpack',
      description: 'Water-resistant full-grain leather, padded 16" laptop sleeve, and hidden pocket for travel security.',
      price: 189.00,
      category: 'Accessories',
      stock: 25,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&h=400&q=80',
      status: 'active',
      createdAt: '2026-06-01T11:20:00Z',
    },
    {
      id: 'prod-6',
      name: 'DeskShield Felt Desk Mat',
      description: 'Premium merino wool felt desk pad, non-slip backing, protecting desks from scratches.',
      price: 34.99,
      category: 'Office',
      stock: 120,
      image: 'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?auto=format&fit=crop&w=400&h=400&q=80',
      status: 'active',
      createdAt: '2026-06-10T09:00:00Z',
    },
    {
      id: 'prod-7',
      name: 'HyperCharge 100W USB-C Cable',
      description: 'Braided nylon cable supporting PD 3.0 up to 100W charging and 10Gbps data speeds. Archived model.',
      price: 19.99,
      category: 'Cables',
      stock: 0,
      image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&h=400&q=80',
      status: 'archived',
      createdAt: '2025-12-05T12:00:00Z',
    }
  ];

  private orders: Order[] = [
    {
      id: 'ORD-89312',
      customerName: 'John Doe',
      customerEmail: 'john.doe@example.com',
      customerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      shippingAddress: '123 Tech Avenue, San Francisco, CA 94105',
      billingAddress: '123 Tech Avenue, San Francisco, CA 94105',
      products: [
        { productId: 'prod-1', name: 'AcousticMax Wireless Headphones', quantity: 1, price: 249.99 }
      ],
      subtotal: 249.99,
      tax: 20.00,
      shippingCharge: 0,
      discount: 10.00,
      totalAmount: 259.99,
      status: 'delivered',
      paymentStatus: 'paid',
      paymentMethod: 'Credit Card (Visa)',
      timeline: [
        { status: 'pending', date: '2026-06-30T10:00:00Z', description: 'Order placed successfully' },
        { status: 'processing', date: '2026-06-30T10:05:00Z', description: 'Payment confirmed' },
        { status: 'shipped', date: '2026-06-30T16:30:00Z', description: 'Package handed to courier' },
        { status: 'out_for_delivery', date: '2026-07-01T08:15:00Z', description: 'Out for delivery' },
        { status: 'delivered', date: '2026-07-01T14:30:00Z', description: 'Delivered to customer' },
      ],
      createdAt: '2026-06-30T10:00:00Z',
      updatedAt: '2026-07-01T14:30:00Z',
    },
    {
      id: 'ORD-89313',
      customerName: 'Jane Smith',
      customerEmail: 'jane.smith@example.com',
      customerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      shippingAddress: '456 Innovation Blvd, Austin, TX 78701',
      billingAddress: '456 Innovation Blvd, Austin, TX 78701',
      products: [
        { productId: 'prod-2', name: 'ClickPro Mechanical Keyboard', quantity: 1, price: 139.99 },
        { productId: 'prod-5', name: 'Nomad Leather Backpack', quantity: 1, price: 189.00 }
      ],
      subtotal: 328.99,
      tax: 26.32,
      shippingCharge: 15.00,
      discount: 0,
      totalAmount: 370.31,
      status: 'processing',
      paymentStatus: 'paid',
      paymentMethod: 'PayPal',
      timeline: [
        { status: 'pending', date: '2026-07-02T10:10:00Z', description: 'Order placed' },
        { status: 'processing', date: '2026-07-02T10:15:00Z', description: 'Payment verified, preparing items' },
      ],
      createdAt: '2026-07-02T10:10:00Z',
      updatedAt: '2026-07-02T10:15:00Z',
    },
    {
      id: 'ORD-89314',
      customerName: 'Bob Johnson',
      customerEmail: 'bob.johnson@example.com',
      customerAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
      shippingAddress: '789 Startup Way, Seattle, WA 98109',
      billingAddress: '789 Startup Way, Seattle, WA 98109',
      products: [
        { productId: 'prod-6', name: 'DeskShield Felt Desk Mat', quantity: 2, price: 34.99 }
      ],
      subtotal: 69.98,
      tax: 5.60,
      shippingCharge: 5.00,
      discount: 0,
      totalAmount: 80.58,
      status: 'shipped',
      paymentStatus: 'paid',
      paymentMethod: 'Apple Pay',
      timeline: [
        { status: 'pending', date: '2026-07-02T16:00:00Z', description: 'Order placed' },
        { status: 'confirmed', date: '2026-07-02T16:05:00Z', description: 'Payment confirmed' },
        { status: 'packed', date: '2026-07-02T16:30:00Z', description: 'Items packed' },
        { status: 'shipped', date: '2026-07-02T16:45:00Z', description: 'Tracking generated' },
      ],
      createdAt: '2026-07-02T16:00:00Z',
      updatedAt: '2026-07-02T16:45:00Z',
    },
    {
      id: 'ORD-89315',
      customerName: 'Alice Vance',
      customerEmail: 'alice.v@example.com',
      customerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      shippingAddress: '321 Cloud Lane, Denver, CO 80202',
      billingAddress: '321 Cloud Lane, Denver, CO 80202',
      products: [
        { productId: 'prod-3', name: 'Optima 34" Curved Monitor', quantity: 1, price: 499.99 }
      ],
      subtotal: 499.99,
      tax: 40.00,
      shippingCharge: 25.00,
      discount: 50.00,
      totalAmount: 514.99,
      status: 'pending',
      paymentStatus: 'pending',
      paymentMethod: 'Bank Transfer',
      timeline: [
        { status: 'pending', date: '2026-07-03T09:00:00Z', description: 'Awaiting payment transfer' },
      ],
      createdAt: '2026-07-03T09:00:00Z',
      updatedAt: '2026-07-03T09:00:00Z',
    },
    {
      id: 'ORD-89316',
      customerName: 'Michael Scott',
      customerEmail: 'michael@dundermifflin.com',
      customerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      shippingAddress: '1725 Slough Avenue, Scranton, PA 18505',
      billingAddress: '1725 Slough Avenue, Scranton, PA 18505',
      products: [
        { productId: 'prod-6', name: 'DeskShield Felt Desk Mat', quantity: 1, price: 34.99 }
      ],
      subtotal: 34.99,
      tax: 2.80,
      shippingCharge: 0,
      discount: 0,
      totalAmount: 37.79,
      status: 'cancelled',
      paymentStatus: 'failed',
      paymentMethod: 'Credit Card (Mastercard)',
      timeline: [
        { status: 'pending', date: '2026-06-25T11:00:00Z', description: 'Order placed' },
        { status: 'cancelled', date: '2026-06-25T11:20:00Z', description: 'Payment declined, order cancelled' },
      ],
      createdAt: '2026-06-25T11:00:00Z',
      updatedAt: '2026-06-25T11:20:00Z',
    }
  ];

  public getProducts() {
    return this.products;
  }

  public getProductById(id: string) {
    return this.products.find(p => p.id === id);
  }

  public addProduct(product: Omit<Product, 'id' | 'createdAt'>) {
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    this.products.unshift(newProduct);
    return newProduct;
  }

  public updateProduct(id: string, updated: Partial<Product>) {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) return null;
    this.products[index] = { ...this.products[index], ...updated } as Product;
    return this.products[index];
  }

  public deleteProduct(id: string) {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) return false;
    this.products.splice(index, 1);
    return true;
  }

  public getOrders() {
    return this.orders;
  }

  public getOrderById(id: string) {
    return this.orders.find(o => o.id === id);
  }

  public addOrder(order: Omit<Order, 'id' | 'createdAt'>) {
    const newOrder: Order = {
      ...order,
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toISOString(),
    };
    this.orders.unshift(newOrder);
    return newOrder;
  }

  public updateOrderStatus(id: string, status: Order['status'], paymentStatus?: Order['paymentStatus']) {
    const index = this.orders.findIndex(o => o.id === id);
    if (index === -1) return null;
    this.orders[index].status = status;
    if (paymentStatus) {
      this.orders[index].paymentStatus = paymentStatus;
    }
    return this.orders[index];
  }

  public getCustomers(): Customer[] {
    // Generate customers from orders list
    const customerMap = new Map<string, { name: string; email: string; ordersCount: number; spent: number; lastOrder: string }>();

    // Add some default customers
    customerMap.set('john.doe@example.com', {
      name: 'John Doe',
      email: 'john.doe@example.com',
      ordersCount: 1,
      spent: 249.99,
      lastOrder: '2026-07-01T14:30:00Z'
    });
    customerMap.set('jane.smith@example.com', {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      ordersCount: 1,
      spent: 328.99,
      lastOrder: '2026-07-02T10:15:00Z'
    });
    customerMap.set('bob.johnson@example.com', {
      name: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      ordersCount: 1,
      spent: 69.98,
      lastOrder: '2026-07-02T16:45:00Z'
    });
    customerMap.set('alice.v@example.com', {
      name: 'Alice Vance',
      email: 'alice.v@example.com',
      ordersCount: 1,
      spent: 499.99,
      lastOrder: '2026-07-03T09:00:00Z'
    });
    customerMap.set('michael@dundermifflin.com', {
      name: 'Michael Scott',
      email: 'michael@dundermifflin.com',
      ordersCount: 1,
      spent: 34.99,
      lastOrder: '2026-06-25T11:20:00Z'
    });

    return Array.from(customerMap.values()).map((c, i) => ({
      id: `cust-${i + 1}`,
      name: c.name,
      email: c.email,
      totalOrders: c.ordersCount,
      totalSpent: parseFloat(c.spent.toFixed(2)),
      lastOrderDate: c.lastOrder,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + i * 100000}?auto=format&fit=crop&w=100&h=100&q=80`
    }));
  }

  public getStats(): DashboardStats {
    const totalRevenue = this.orders
      .filter(o => o.status !== 'cancelled' && o.paymentStatus === 'paid')
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const totalSales = this.orders.filter(o => o.status !== 'cancelled').length;
    const activeUsers = this.getCustomers().length;
    const totalProducts = this.products.filter(p => p.status === 'active').length;

    const salesChartData = [
      { month: 'Jan', revenue: 4000, sales: 24 },
      { month: 'Feb', revenue: 3000, sales: 18 },
      { month: 'Mar', revenue: 5000, sales: 30 },
      { month: 'Apr', revenue: 4500, sales: 27 },
      { month: 'May', revenue: 6000, sales: 36 },
      { month: 'Jun', revenue: 5500, sales: 33 },
      { month: 'Jul', revenue: parseFloat(totalRevenue.toFixed(2)), sales: totalSales },
    ];

    const categoryCounts: { [key: string]: number } = {};
    this.products.forEach(p => {
      categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    });

    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
    const categoryChartData = Object.keys(categoryCounts).map((key, i) => ({
      name: key,
      value: categoryCounts[key],
      color: colors[i % colors.length]
    }));

    return {
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      totalSales,
      activeUsers,
      totalProducts,
      salesChartData,
      categoryChartData,
      recentOrders: this.orders.slice(0, 5),
    };
  }
}

// Global singleton for API
export const db = new MockDatabase();
