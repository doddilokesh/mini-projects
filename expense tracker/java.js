let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let chart = null;

const form = document.getElementById('transactionForm');
const transactionsList = document.getElementById('transactionsList');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpensesEl = document.getElementById('totalExpenses');
const balanceEl = document.getElementById('balance');
const filterCategory = document.getElementById('filterCategory');
const filterType = document.getElementById('filterType');
const clearAllBtn = document.getElementById('clearAll');

document.getElementById('date').valueAsDate = new Date();

form.addEventListener('submit', addTransaction);
filterCategory.addEventListener('change', displayTransactions);
filterType.addEventListener('change', displayTransactions);
clearAllBtn.addEventListener('click', clearAllData);

function addTransaction(e) {
    e.preventDefault();
    
    const transaction = {
        id: Date.now(),
        description: document.getElementById('description').value,
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value,
        type: document.getElementById('type').value,
        date: document.getElementById('date').value
    };
    
    transactions.push(transaction);
    saveToLocalStorage();
    updateUI();
    form.reset();
    document.getElementById('date').valueAsDate = new Date();
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveToLocalStorage();
    updateUI();
}

function saveToLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function updateSummary() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    
    totalIncomeEl.textContent = `₹${income.toFixed(2)}`;
    totalExpensesEl.textContent = `₹${expenses.toFixed(2)}`;
    balanceEl.textContent = `₹${(income - expenses).toFixed(2)}`;
}

function displayTransactions() {
    const category = filterCategory.value;
    const type = filterType.value;
    
    let filtered = transactions;
    
    if (category !== 'all') {
        filtered = filtered.filter(t => t.category === category);
    }
    
    if (type !== 'all') {
        filtered = filtered.filter(t => t.type === type);
    }
    
    if (filtered.length === 0) {
        transactionsList.innerHTML = '<div class="no-transactions">No transactions found</div>';
        return;
    }
    
    transactionsList.innerHTML = filtered
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .map(t => `
            <div class="transaction-item ${t.type}">
                <div class="transaction-info">
                    <h4>${t.description}</h4>
                    <p>${t.category} • ${new Date(t.date).toLocaleDateString()}</p>
                </div>
                <div class="transaction-amount ${t.type}">
                    ${t.type === 'income' ? '+' : '-'}₹${t.amount.toFixed(2)}
                </div>
                <button class="delete-btn" onclick="deleteTransaction(${t.id})">Delete</button>
            </div>
        `).join('');
}

function updateChart() {
    const expenses = transactions.filter(t => t.type === 'expense');
    const categoryData = {};
    
    expenses.forEach(t => {
        categoryData[t.category] = (categoryData[t.category] || 0) + t.amount;
    });
    
    const ctx = document.getElementById('expenseChart').getContext('2d');
    
    if (chart) {
        chart.destroy();
    }
    
    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(categoryData),
            datasets: [{
                data: Object.values(categoryData),
                backgroundColor: [
                    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
                    '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function clearAllData() {
    if (confirm('Are you sure you want to delete all transactions?')) {
        transactions = [];
        saveToLocalStorage();
        updateUI();
    }
}

function updateUI() {
    updateSummary();
    displayTransactions();
    updateChart();
}

updateUI();
