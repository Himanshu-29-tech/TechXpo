// Load existing logs from LocalStorage or initialize empty array
let logs = JSON.parse(localStorage.getItem('irrigationLogs')) || [];

const irrigationAlert = document.getElementById('irrigation-alert');
const weatherAlert = document.getElementById('weather-alert');
const pestAlert = document.getElementById('pest-alert');

function updateAlerts() {
    const today = new Date();
    const lastLog = logs[0]; // Most recent log

    // Irrigation Alert
    if (lastLog) {
        const lastDate = new Date(lastLog.date);
        const daysSince = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
        if (daysSince >= 3) {
            irrigationAlert.textContent = 'Warning: Time to irrigate – soil may be dry!';
            irrigationAlert.className = 'alert-box warning';
        } else {
            irrigationAlert.textContent = `Info: Next irrigation in ${3 - daysSince} days.`;
            irrigationAlert.className = 'alert-box info';
        }
    } else {
        irrigationAlert.textContent = 'Info: Log an irrigation to get reminders!';
        irrigationAlert.className = 'alert-box info';
    }

    // Mock Weather Alert (replace with API later)
    const mockWeather = Math.random() > 0.7; // 30% chance of rain
    if (mockWeather) {
        weatherAlert.textContent = 'Warning: Rain expected – reduce irrigation!';
        weatherAlert.className = 'alert-box warning';
    } else {
        weatherAlert.textContent = 'Info: Clear weather – irrigate as planned.';
        weatherAlert.className = 'alert-box info';
    }

    // Mock Pest Alert (based on season – September is late monsoon)
    const month = today.getMonth(); // 0-11, September is 8
    if (month === 8 && Math.random() > 0.6) { // 40% chance in September
        pestAlert.textContent = 'Warning: Pest risk high – check for insects!';
        pestAlert.className = 'alert-box warning';
    } else {
        pestAlert.textContent = 'Info: No immediate pest risk detected.';
        pestAlert.className = 'alert-box info';
    }
}

// Initial alert update
updateAlerts();

// Optional: Update alerts every 10 minutes (simulating real-time)
setInterval(updateAlerts, 600000);