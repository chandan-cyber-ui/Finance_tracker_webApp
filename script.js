let transactions = [];
let monthlyIncome = 0;
let monthlyExpances = 0;

const today = new Date().toISOString().split('T')[0];

// Initialize the page when it loads
document.addEventListener('DOMContentLoaded', function() {
    // Set today's date in input fields
    loadData(); 
    document.getElementById('income-date').value = today;
    document.getElementById('expances-date').value = today;
    
    // Initialize dashboard and transaction history
    updateDashboard();
    updateTransactionHistory();
});

function openIncomeModel() {
    document.getElementById('incomemodel').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function openExpancesModel() {
    document.getElementById('expancesmodel').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModel(modelId) {
    document.getElementById(modelId).style.display = 'none';
    document.body.style.overflow = 'auto';
}

window.onclick = function(event) {
    const incomeModel = document.getElementById('incomemodel');
    const expancesModel = document.getElementById('expancesmodel');
    if (event.target === incomeModel) {
        closeModel('incomemodel');
    } else if (event.target === expancesModel) {
        closeModel('expancesmodel');
    }
}

function addIncome() {
    const amount = parseFloat(document.getElementById('income-amount').value);
    const date = document.getElementById('income-date').value;
    const category = document.getElementById('income-category').value; // MOVED THIS LINE UP
    
    // FIXED: Check amount, date, and category properly
    if (isNaN(amount) || amount <= 0 || !date || !category) {
        alert('Please enter valid amount, date, and category');
        return;
    }
    
    const description = document.getElementById('income-description').value;
    const newTransaction = {
        id: transactions.length + 1,
        date: date,
        amount: amount,
        status: "Success",
        type: "Income",
        category: category,
        description: description
    };
    
    transactions.unshift(newTransaction);
    monthlyIncome += amount;
    saveData();
    
    updateDashboard();
    updateTransactionHistory();
    closeModel('incomemodel');
    
    // Clear input fields
    document.getElementById('income-amount').value = '';
    document.getElementById('income-description').value = '';
    document.getElementById('income-date').value = today;
    
    // Check if you have a showNotification function instead
    alert('Income added successfully');
   
}

function addExpances() {
    const amount = parseFloat(document.getElementById('expances-amount').value);
    const date = document.getElementById('expances-date').value;
    
    if (isNaN(amount) || amount <= 0 || !date) {
        alert('Please enter a valid amount and date');
        return;
    }
    
    const category = document.getElementById('expances-category').value;
    const description = document.getElementById('expances-description').value;
    const newTransaction = {
        id: transactions.length + 1,
        date: date,
        amount: -amount,
        status: "Success",
        type: "Expances",
        category: category,
        description: description
    };
    
    transactions.unshift(newTransaction);
    monthlyExpances += amount;
     saveData();
    updateDashboard();
    updateTransactionHistory();
    closeModel('expancesmodel');
    
    // Clear input fields
    document.getElementById('expances-amount').value = '';
    document.getElementById('expances-description').value = '';
    document.getElementById('expances-date').value = today;
    
    alert('Expense added successfully');
}

function updateDashboard() {
    document.querySelector('.income-amount').textContent = `${monthlyIncome.toLocaleString()}.00`;
    document.querySelector('.expances-amount').textContent = `${monthlyExpances.toLocaleString()}.00`;
    document.querySelector('#balance').textContent = `${(monthlyIncome - monthlyExpances).toLocaleString()}.00`;
}

function updateTransactionHistory() {
    const tbody = document.getElementById('transaction-body');

    tbody.innerHTML = "";

   const recentTransactions = transactions.slice(0, 5);

    transactions.forEach((tx) => {
        const row = document.createElement("tr");

        const amountClass = tx.amount > 0 ? "green" : "red";
        const amountText = tx.amount > 0 
            ? `₹${tx.amount}` 
            : `-₹${Math.abs(tx.amount)}`;

        row.innerHTML = `
            <td>${tx.date}</td>
            <td class="blue">${tx.category || tx.type}</td>
            <td class="${amountClass}">${amountText}</td>
            <td><span class="status success">${tx.status}</span></td>
            <td style="color: red;">
               --
            </td>
        `;

        tbody.appendChild(row);
    });
}

function saveData() {
    localStorage.setItem(
        "financeTracker",
        JSON.stringify({
            transactions,
            monthlyIncome,
            monthlyExpances
        })
    );
}


function loadData() {
    const data = localStorage.getItem("financeTracker");
    if (data) {
        const parsed = JSON.parse(data);
        transactions = parsed.transactions || [];
        monthlyIncome = parsed.monthlyIncome || 0;
        monthlyExpances = parsed.monthlyExpances || 0;
    }
}

