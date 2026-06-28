let weathericon = document.getElementById("weathericon");
let weathertype = document.getElementById("weathertype");
let degrees = document.getElementById("degrees");
let state = document.getElementById("state");
let weathercolour = document.getElementById("Weather");
let cards = document.querySelectorAll(".card");
let Feels_Like = document.getElementById("Feels_Like");
let Humidity = document.getElementById("Humidity");
let Wind_Speed = document.getElementById("Wind_Speed");
let Pressure = document.getElementById("Pressure");

let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

async function fetchsearch(city, save) {

    let res = await fetch(`https://weather-forecast-website-rol3.onrender.com/weather?city=${city}&save=${save}`);

    let result = await res.json();

    console.log(result);

    degrees.innerText = `${result.main.temp}°C`;
    weathertype.innerText = result.weather[0].description;
    state.innerText = `📍${result.name}`;

    if (result.weather[0].main == "Clouds") {
        weathericon.innerText = "☁️";
        weathercolour.style.background = "linear-gradient(to bottom, grey, white)";
    }
    else if (result.weather[0].main == "Clear") {
        weathericon.innerText = "☀️";
        weathercolour.style.background = "linear-gradient(to bottom, #4FC3F7, #BBDEFB)";
    }
    else if (result.weather[0].main == "Rain") {
        weathericon.innerText = "🌧️";
        weathercolour.style.background = "linear-gradient(to bottom, #546E7A, #90A4AE)";
    }
    else if (result.weather[0].main == "Thunderstorm") {
        weathericon.innerText = "⛈️";
        weathercolour.style.background = "linear-gradient(to bottom, #37474F, #607D8B)";
    }
    else if (result.weather[0].main == "Snow") {
        weathericon.innerText = "❄️";
        weathercolour.style.background = "linear-gradient(to bottom, #E3F2FD, #FFFFFF)";
    }
    else {
        weathericon.innerText = "🌤️";
    }

    Feels_Like.innerText = `🌡️ Feels Like :- ${result.main.feels_like}°C`;
    Humidity.innerText = `💧 Humidity :- ${result.main.humidity}%`;
    Wind_Speed.innerText = `💨 Wind Speed :- ${result.wind.speed} m/s`;
    Pressure.innerText = `🧭 Pressure :- ${result.main.pressure} hPa`;
}

async function weekweather(city) {

    let res = await fetch(`https://weather-forecast-website-rol3.onrender.com/forecast?city=${city}`);

    let result = await res.json();

    console.log(result);

    let forecast = [];

    for (let item of result.list) {
        if (item.dt_txt.includes("12:00:00")) {
            forecast.push(item);
        }
    }

    for (let i = 0; i < forecast.length && i < cards.length; i++) {

        let date = new Date(forecast[i].dt_txt);
        let n = date.getDay();
        let day = days[n];

        let card = cards[i].querySelector(".day");
        card.innerText = day;

        let icon = cards[i].querySelector(".icon");

        if (forecast[i].weather[0].main == "Clear") {
            icon.innerText = "☀️";
        }
        else if (forecast[i].weather[0].main == "Clouds") {
            icon.innerText = "☁️";
        }
        else if (forecast[i].weather[0].main == "Rain") {
            icon.innerText = "🌧️";
        }
        else if (forecast[i].weather[0].main == "Thunderstorm") {
            icon.innerText = "⛈️";
        }
        else if (forecast[i].weather[0].main == "Snow") {
            icon.innerText = "❄️";
        }
        else if (forecast[i].weather[0].main == "Drizzle") {
            icon.innerText = "🌦️";
        }
        else if (
            forecast[i].weather[0].main == "Mist" ||
            forecast[i].weather[0].main == "Fog" ||
            forecast[i].weather[0].main == "Haze"
        ) {
            icon.innerText = "🌫️";
        }
        else {
            icon.innerText = "🌤️";
        }

        let temp = cards[i].querySelector(".temperature");
        temp.innerText = `${forecast[i].main.temp}°C`;
    }
}

function weatherget() {

    let inputbox = document.getElementById("cityname");
    let searchbtn = document.getElementById("subc");

    searchbtn.onmouseover = function () {
        searchbtn.style.color = "blue";
    };

    searchbtn.onmouseout = function () {
        searchbtn.style.color = "grey";
    };

    searchbtn.onclick = function () {

        if (inputbox.value == "") {
            alert("Please enter the city");
        }
        else {

            let city = inputbox.value;

            inputbox.value = "";

            fetchsearch(city, true);
            weekweather(city);
        }
    };
}

fetchsearch("Delhi", false);
weekweather("Delhi");
weatherget();