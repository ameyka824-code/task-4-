const apiKey = "46c1d13be748ce55f1a7c8c0e5cf51e2";

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerHTML = data.name;
        document.getElementById("temp").innerHTML =
            `🌡 Temperature: ${data.main.temp} °C`;

        document.getElementById("desc").innerHTML =
            `☁ Weather: ${data.weather[0].description}`;

        document.getElementById("humidity").innerHTML =
            `💧 Humidity: ${data.main.humidity}%`;

        document.getElementById("wind").innerHTML =
            `💨 Wind Speed: ${data.wind.speed} m/s`;

        localStorage.setItem("lastCity", city);

    } catch (error) {

        alert("City not found!");

    }

}

window.onload = () => {

    const lastCity = localStorage.getItem("lastCity");

    if (lastCity) {
        document.getElementById("city").value = lastCity;
    }

};