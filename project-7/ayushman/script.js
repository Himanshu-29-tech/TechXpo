const form = document.getElementById('irrigation-form');
const irrigationList = document.getElementById('irrigation-list');

let irrigationRecords = [];

// Load saved irrigation data from localStorage
function loadData() {
    const saved = localStorage.getItem('irrigationRecords');
    if (saved) {
        irrigationRecords = JSON.parse(saved);
        renderList();
    }
}

// Save irrigation data to localStorage
function saveData() {
    localStorage.setItem('irrigationRecords', JSON.stringify(irrigationRecords));
}

// Render irrigation records to the list
function renderList() {
    irrigationList.innerHTML = '';

    if (irrigationRecords.length === 0) {
        irrigationList.innerHTML = '<li>No irrigation records yet.</li>';
        return;
    }

    irrigationRecords.forEach(record => {
        const li = document.createElement('li');
        li.textContent = `${record.date} — ${record.amount} liters on "${record.field}"`;
        irrigationList.appendChild(li);
    });
}

// Handle form submit
form.addEventListener('submit', event => {
    event.preventDefault();

    const date = document.getElementById('date').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const field = document.getElementById('field').value.trim();

    if (!date || isNaN(amount) || amount <= 0 || !field) {
        alert('Please provide valid input for all fields.');
        return;
    }

    const newRecord = { date, amount, field };
    irrigationRecords.push(newRecord);
    saveData();
    renderList();

    form.reset();
});

// Initialize app
loadData();