// OpenWeatherMap API key (replace with your own API key)
const API_KEY = "YOUR_OPENWEATHER_API_KEY";

// Function to get the user's geolocation
function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(fetchWeatherData, handleGeolocationError);
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}

// Fetch weather data based on user's location
function fetchWeatherData(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    
    // OpenWeatherMap API URL for current weather
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            processWeatherData(data, latitude, longitude);
        })
        .catch(error => console.error("Error fetching weather data:", error));
}

// Process the weather data and display warnings
function processWeatherData(data, latitude, longitude) {
    const cityName = data.name; // Extract city name
    const temperature = data.main.temp; // Extract temperature
    const weather = data.weather[0].main;
    const rain = data.rain ? data.rain["1h"] : 0; // Rain volume in the last 1 hour (in mm)
    const warningElement = document.getElementById("warning");
    const nearbyElement = document.getElementById("nearby");
    
    // Display weather status with city name and temperature
    const statusElement = document.getElementById("status");
    statusElement.innerHTML = `📍 <b>${cityName}</b><br>🌡 Temperature: <b>${temperature}°C</b><br>☁ Weather: <b>${weather}</b><br>🌧 Rain: <b>${rain} mm</b>`;

    // Determine warning levels based on rain data
    if (rain > 50) {
        warningElement.textContent = "Warning: Red Zone! Heavy rainfall detected!";
        warningElement.className = "red";
        nearbyElement.textContent = "Look for nearby Green Zones!";
    } else if (rain > 10) {
        warningElement.textContent = "Warning: Yellow Zone! Mild rainfall detected.";
        warningElement.className = "yellow";
        nearbyElement.textContent = "Stay alert for potential flooding.";
    } else {
        warningElement.textContent = "Safe Zone! No significant rain.";
        warningElement.className = "green";
        nearbyElement.textContent = "Conditions are clear in your area.";
    }
}

// Handle geolocation error
function handleGeolocationError(error) {
    alert("Unable to retrieve your location. Please allow location access or enter your location manually.");
}

// Initialize the app by fetching the user's location
window.onload = function() {
    getUserLocation();
};
