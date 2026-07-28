const API_KEY = "3549e1a5f02207a75683b5b347648db1";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("getWeatherBtn");
 
const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const errorMessageEl = document.getElementById("error-message");
const resultEl = document.getElementById("result");
 
const cityNameEl = document.getElementById("city-name");
const dateEl = document.getElementById("date");
const weatherIconEl = document.getElementById("weather-icon");
const tempEl = document.getElementById("temp");
const descriptionEl = document.getElementById("description");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

loadingEl.classList.add("hidden");

searchBtn.addEventListener("click", handleSearch);
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});

async function handleSearch() {
  const city = cityInput.value.trim();

  if(!city){
    showError("Please Enter a city name");
    return;
  }

  searchBtn.Disabled= true;
  showLoading();

    try {
    const data = await getWeather(city);
    renderWeather(data);
  } catch (err) {
    showError(err.message || "Something went wrong. Try again.");
  } finally {
    searchBtn.disabled = false; // always runs — success OR error
  }
  cityInput.value="";
}

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${API_KEY}&units=metric`;
 
  const response = await fetch(url);
 
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("City not found. Check the spelling and try again.");
    }
    throw new Error("Could not fetch weather data.");
  }
 
  return await response.json();
}


function renderWeather(data) {
  cityNameEl.textContent = data.name;
  dateEl.textContent = formatDate(new Date());
 
  const iconCode = data.weather[0].icon;
  weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  weatherIconEl.alt = data.weather[0].description;
 
  tempEl.textContent = `${Math.round(data.main.temp)}°C`;
  descriptionEl.textContent = data.weather[0].description;
 
  humidityEl.textContent = `${data.main.humidity}%`;
  windEl.textContent = `${data.wind.speed} km/h`;
 
  showResult();
}
 
function formatDate(date) {
  const options = { weekday: "short", day: "numeric", month: "short" };
  return date.toLocaleDateString("en-US", options);
}
  
function showLoading(){
  loadingEl.classList.remove("hidden");
  errorEl.classList.add("hidden");
  resultEl.classList.add("hidden");
}

function showResult() {
  loadingEl.classList.add("hidden");
  errorEl.classList.add("hidden");
  resultEl.classList.remove("hidden");
}
 
function showError(message) {
  errorMessageEl.textContent = message;
  loadingEl.classList.add("hidden");
  resultEl.classList.add("hidden");
  errorEl.classList.remove("hidden");
}