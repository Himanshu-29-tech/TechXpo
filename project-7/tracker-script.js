const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  // ... (add full config)
};

// Initialize Firebase (uncomment if using Firebase)
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// For MVP, use localStorage (comment out Firebase lines below if not set up)
let logs = JSON.parse(localStorage.getItem('irrigationLogs')) || [];

const form = document.getElementById('irrigation-form');
const list = document.getElementById('logs-list');
const reminders = document.getElementById('reminders');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const date = document.getElementById('log-date').value;
  const notes = document.getElementById('notes').value;
  const log = { date, notes, timestamp: new Date().toISOString() };
  logs.unshift(log); // Add to front
  localStorage.setItem('irrigationLogs', JSON.stringify(logs));
  // Firebase save (optional)
  // db.collection('irrigationLogs').add(log);
  displayLogs();
  form.reset();
  checkReminders();
});

function displayLogs() {
  list.innerHTML = logs.map(log => `<li>${log.date}: ${log.notes}</li>`).join('');
}

function checkReminders() {
  const today = new Date();
  const lastLog = logs[0];
  if (lastLog) {
    const lastDate = new Date(lastLog.date);
    const daysSince = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
    if (daysSince >= 3) {
      reminders.innerHTML = 'Reminder: Time to irrigate – check soil moisture!';
    } else {
      reminders.innerHTML = `Next irrigation in ${3 - daysSince} days.`;
    }
  } else {
    reminders.innerHTML = 'Log your first irrigation to get started!';
  }
}

// Load on page load
displayLogs();
checkReminders();