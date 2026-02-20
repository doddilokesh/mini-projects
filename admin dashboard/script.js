// Sample data
const stats = {
    users: 12458,
    revenue: 89750,
    orders: 3842,
    rating: 4.8
};

const orders = [
    { id: '#ORD-001', customer: 'John Doe', product: 'Laptop Pro', amount: 1299, status: 'completed', date: '2024-02-01' },
    { id: '#ORD-002', customer: 'Jane Smith', product: 'Wireless Mouse', amount: 49, status: 'pending', date: '2024-02-02' },
    { id: '#ORD-003', customer: 'Mike Johnson', product: 'Keyboard RGB', amount: 129, status: 'completed', date: '2024-02-02' },
    { id: '#ORD-004', customer: 'Sarah Williams', product: 'Monitor 4K', amount: 599, status: 'completed', date: '2024-02-03' },
    { id: '#ORD-005', customer: 'David Brown', product: 'Webcam HD', amount: 89, status: 'cancelled', date: '2024-02-03' },
    { id: '#ORD-006', customer: 'Emily Davis', product: 'Headphones', amount: 199, status: 'pending', date: '2024-02-04' },
    { id: '#ORD-007', customer: 'Chris Wilson', product: 'USB Hub', amount: 35, status: 'completed', date: '2024-02-04' },
    { id: '#ORD-008', customer: 'Lisa Anderson', product: 'Laptop Stand', amount: 79, status: 'completed', date: '2024-02-05' }
];

// Animate counters
function animateCounter(element, target, prefix = '', suffix = '') {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
    }, 20);
}

animateCounter(document.getElementById('totalUsers'), stats.users);
animateCounter(document.getElementById('totalRevenue'), stats.revenue, '$');
animateCounter(document.getElementById('totalOrders'), stats.orders);
animateCounter(document.getElementById('avgRating'), stats.rating);

// Sales Chart
const salesCtx = document.getElementById('salesChart').getContext('2d');
const salesChart = new Chart(salesCtx, {
    type: 'line',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Sales',
            data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            tension: 0.4,
            fill: true,
            pointRadius: 5,
            pointBackgroundColor: '#667eea',
            pointBorderColor: '#fff',
            pointBorderWidth: 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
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
                        return '$' + value.toLocaleString();
                    }
                }
            }
        }
    }
});

// Revenue Chart
const revenueCtx = document.getElementById('revenueChart').getContext('2d');
const revenueChart = new Chart(revenueCtx, {
    type: 'doughnut',
    data: {
        labels: ['Products', 'Services', 'Subscriptions'],
        datasets: [{
            data: [45, 30, 25],
            backgroundColor: [
                'rgba(102, 126, 234, 0.8)',
                'rgba(17, 153, 142, 0.8)',
                'rgba(240, 147, 251, 0.8)'
            ],
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    }
});

// Render orders table
function renderOrders() {
    const tbody = document.getElementById('ordersBody');
    tbody.innerHTML = orders.map(order => `
        <tr>
            <td><strong>${order.id}</strong></td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td><strong>$${order.amount}</strong></td>
            <td><span class="status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></td>
            <td>${order.date}</td>
        </tr>
    `).join('');
}

renderOrders();

// Export functionality
document.querySelector('.btn-export').addEventListener('click', () => {
    let csv = 'Order ID,Customer,Product,Amount,Status,Date\n';
    orders.forEach(order => {
        csv += `${order.id},${order.customer},${order.product},$${order.amount},${order.status},${order.date}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'orders.csv';
    a.click();
    URL.revokeObjectURL(url);
});

// Period change
document.getElementById('salesPeriod').addEventListener('change', (e) => {
    const period = e.target.value;
    let newData;
    
    if (period === 'Last 7 days') {
        newData = [12000, 19000, 15000, 25000, 22000, 30000, 28000];
    } else if (period === 'Last 30 days') {
        newData = [15000, 22000, 18000, 28000, 25000, 35000, 32000];
    } else {
        newData = [20000, 25000, 22000, 32000, 30000, 40000, 38000];
    }
    
    salesChart.data.datasets[0].data = newData;
    salesChart.update();
});

// Nav active state
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});
