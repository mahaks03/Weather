let apiKey = '4d8fb5b93d4af21d66a2948710284366'
let apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

let cityInput = document.getElementById('cityInput');
let city = document.getElementById('city');
let temperature = document.getElementById('temperature');
let condition = document.getElementById('condition');
let message = document.getElementById('message');

async function getweather(cityName) {
    message.textContent = '';
    condition.textContent = 'Fetching current weather...';

    let url = `${apiUrl}?q=${cityName}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);

        let weather = await response.json();
        city.textContent = `${weather.name}, ${weather.sys.country}`;
        temperature.textContent = `${Math.round(weather.main.temp)}°C`;
        condition.textContent = `${weather.weather[0].description} | Feels like ${Math.round(weather.main.feels_like)}°C`;
    } catch (error) {
        city.textContent = '--';
        temperature.textContent = '--°C';
        condition.textContent = 'Weather unavailable';
        message.textContent = error.message;
    }
}