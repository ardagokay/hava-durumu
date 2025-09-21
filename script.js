const API_KEY = '388e602abcbbed716b16e694ab14d73e';
const searchButton = document.querySelector('.search-button');
const searchInput = document.querySelector('.search-input');
const container = document.querySelector('.container');
const infoContainer = document.querySelector('.info-container');
const notFound = document.querySelector('.not-found');
const dynamicBg = document.getElementById('dynamic-bg');

searchButton.addEventListener('click', () => {
    fetchWeatherByCity(searchInput.value);
});

searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        fetchWeatherByCity(e.target.value);
    }
});

function fetchWeatherByCity(city) {
    if (city.trim() === '') return;
    const formattedCity = city.trim();
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${formattedCity}&units=metric&appid=${API_KEY}&lang=tr`)
        .then(response => {
            if (!response.ok) {
                handleError();
                throw new Error('City not found');
            }
            return response.json();
        })
        .then(json => {
            updateUI(json);
        })
        .catch(error => console.error('Hata:', error.message));
}

function updateUI(json) {
    container.classList.add('active');
    notFound.classList.remove('visible');
    infoContainer.classList.add('visible');
    
    dynamicBg.style.animationPlayState = 'paused';
    const weatherCondition = json.weather[0].main.toLowerCase();
    dynamicBg.className = '';
    dynamicBg.classList.add(weatherCondition);
    
    if (weatherCondition === 'rain' || weatherCondition === 'drizzle') dynamicBg.classList.add('rain-anim');
    else if (weatherCondition === 'snow') dynamicBg.classList.add('snow-anim');
    else if (weatherCondition === 'clouds') dynamicBg.classList.add('clouds-anim');

    document.querySelector('.location').textContent = `${json.name}, ${json.sys.country}`;
    document.querySelector('.temperature').innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;
    document.querySelector('.description').textContent = json.weather[0].description;
    document.querySelector('.feels-like').textContent = `${parseInt(json.main.feels_like)}°C`;
    document.querySelector('.humidity').textContent = `${json.main.humidity}%`;
    document.querySelector('.wind-speed').textContent = `${parseInt(json.wind.speed)} km/s`;
    
    const weatherIcon = document.querySelector('.weather-icon');
    switch (weatherCondition) {
        case 'clear': weatherIcon.src = 'images/clear.svg'; break;
        case 'clouds': weatherIcon.src = 'images/cloud.svg'; break;
        case 'rain': weatherIcon.src = 'images/rain.svg'; break;
        case 'drizzle': weatherIcon.src = 'images/drizzle.svg'; break;
        case 'thunderstorm': weatherIcon.src = 'images/thunderstorm.svg'; break;
        case 'snow': weatherIcon.src = 'images/snow.svg'; break;
        case 'mist':
        case 'haze':
        case 'fog': weatherIcon.src = 'images/mist.svg'; break;
        default: weatherIcon.src = '';
    }
}

function handleError() {
    container.classList.remove('active');
    infoContainer.classList.remove('visible');
    notFound.classList.add('visible');
    dynamicBg.className = ''; 
    dynamicBg.style.animationPlayState = 'running';
    document.body.style.backgroundColor = '#1b1b1b';
}