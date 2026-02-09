// f4a3851387ee5f0277426752bb8c1d6d


const date = document.getElementById('date');
const city = document.getElementById('city');
const temp = document.getElementById('temp');
const tempImg = document.getElementById('tempImg');
const description = document.getElementById('description');
const tempMax = document.getElementById('tempMax');
const tempMin = document.getElementById('tempMin');

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

let dateObj = new Date();
let month = months[dateObj.getUTCMonth()];
let day = dateObj.getUTCDate();
let year = dateObj.getUTCFullYear();

date.textContent = `${month} ${day}, ${year}`;

const app = document.getElementById('app');

const getWeather = async () => {
    try {
        const cityName = document.getElementById('searchBarInput').value.trim();
        if (cityName === '') {
            alert('You must write something')
            return;
        }

        const weatherDataFetch = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=f4a3851387ee5f0277426752bb8c1d6d&units=metric`, {
            headers: {
                Accept: 'application/json'
            }
        });

        const weatherData = await weatherDataFetch.json();
        localStorage.setItem("lastCity", weatherData.name);
        city.textContent = weatherData.name;
        description.textContent = `${weatherData.weather[0].main}`;
        tempImg.innerHTML = `<img src='https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png'>`;
        temp.innerHTML = `<h2>${Math.round(weatherData.main.temp)}°C</h2>`;
        tempMax.textContent = `${weatherData.main.temp_max}°C`;
        tempMin.textContent = `${weatherData.main.temp_min}°C`;
    }
    catch(error) {
        console.log(error);
    }

    searchBarInput.value = '';
    

}

const loadSavedCity = () => {
  const savedCity = localStorage.getItem("lastCity");
  if (savedCity) {
    document.getElementById("searchBarInput").value = savedCity;
    getWeather();
  }
};

loadSavedCity();
