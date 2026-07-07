const apiKey = "d29079e28bc5ec0fb6d41b7f45eada94";

async function checkWeather(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(apiUrl);
    const data = await response.json();

    switch (data.weather[0].main){
        case "Clear":
            document.querySelector(".weather-icon").src = "images/clear.png";
            break;
        case "Rain":
            document.querySelector(".weather-icon").src = "images/rain.png";
            break;
        case "Snow":
            document.querySelector(".weather-icon").src = "images/snow.png";
            break;
        case "Clouds":
            document.querySelector(".weather-icon").src = "images/clouds.png";
            break;
        case "Drizzle":
            document.querySelector(".weather-icon").src = "images/drizzle.png";
            break;
        case "Mist":
            document.querySelector(".weather-icon").src = "images/mist.png";
            break;
        default:
            document.querySelector(".weather-icon").src = "images/clear.png";
    }

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " m/s"; 

}

 document.querySelector(".search-btn").addEventListener("click", () => {
        checkWeather(document.querySelector(".search-input").value);
    });

    document.querySelector(".search-input").addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            checkWeather(document.querySelector(".search-input").value);
        }
    });