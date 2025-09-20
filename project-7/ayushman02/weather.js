window.onload = function() {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(success, error);
  } else {
    document.getElementById("location").textContent = "Location not supported";
  }

  function success(position) {
    var lat = position.coords.latitude;
    var lon = position.coords.longitude;
    var apiKey = "3fffcbbfcaa6676254ef0e4bb4ee5ddf";  // Your API key here

    // Current weather URL
    var weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    // One Call API URL for forecast (remove exclude to get hourly)
    var forecastUrl = `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&exclude=current,minutely,daily,alerts`;

    // Fetch current weather
    fetch(weatherUrl)
      .then(response => response.json())
      .then(data => {
        document.getElementById("location").textContent = `${data.name}`;
        document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;

        // Match weather description to emoji
        let emoji = "";
        const main = data.weather[0].main.toLowerCase();

        // Add background control here
        const widget = document.getElementById("weather-widget");
        widget.classList.remove("rainy", "thunderstorm", "lightning"); // Clear previous classes

        if(main === "rain" || main === "drizzle") {
          emoji = "🌧️";
          widget.classList.add("rainy");
        } else if(main === "thunderstorm") {
          emoji = "⛈️";
          widget.classList.add("thunderstorm");
        } else if(main === "lightning") {
          emoji = "🌩️";
          widget.classList.add("lightning");
        } else if (main === "clear") {
          emoji = "☀️";
          widget.style.background = "#e3f2fd";
        } else if (main === "clouds") {
          emoji = "☁️";
          widget.style.background = "#e3f2fd";
        } else if (main === "snow") {
          emoji = "❄️";
          widget.style.background = "#e3f2fd";
        } else if (main === "mist" || main === "fog" || main === "haze") {
          emoji = "🌫️";
          widget.style.background = "#e3f2fd";
        }

        document.getElementById("description").textContent = `${data.weather[0].description} ${emoji}`;
      })
      .catch(() => {
        document.getElementById("location").textContent = "Unable to fetch weather";
      });

    // Fetch hourly forecast
    fetch(forecastUrl)
      .then(response => response.json())
      .then(forecastData => {
        // Check rain in next 2 hours
        let rainSoon = false;
        for (let i = 0; i < 2; i++) {
          if (forecastData.hourly[i].weather[0].main.toLowerCase() === "rain" ||
              forecastData.hourly[i].pop > 0.3) {  // 'pop' is probability of precipitation
            rainSoon = true;
            break;
          }
        }
        const promptEl = document.getElementById("prompt");
        if (rainSoon) {
          promptEl.textContent = "Rain expected in next 2 hours";
        } else {
          promptEl.textContent = "";
        }
      })
      .catch(() => {
        // Optionally handle errors silently for the prompt
      });
  }

  function error() {
    document.getElementById("location").textContent = "Unable to retrieve location";
  }
}