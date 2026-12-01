var countryContainer = document.getElementById("countryContainer");
var message = document.getElementById("message");
var countryInput = document.getElementById("countryInput");
var countryList = [];

function searchCountry() {
    var countryName = countryInput.value.trim();

    countryContainer.innerHTML = "";
    message.className = "message";

    if (countryName == "") {
        message.innerHTML = "Please enter a country name.";
        message.className = "message error";
        return;
    }

    message.innerHTML = "Searching for " + countryName + "...";

    var url = "https://countries.dev/name/" + encodeURIComponent(countryName);

    fetch(url)
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Country not found.");
        }
        return response.json();
    })
    .then(function(data) {
        countryList = data;

        if (countryList.length == 0) {
            message.innerHTML = "No country found. Please check the spelling.";
            message.className = "message error";
            return;
        }

        message.innerHTML = countryList.length + " matching country result(s) found.";
        showCountries();
    })
    .catch(function(error) {
        message.innerHTML = "Could not load country data. Please check your internet connection or try again.";
        message.className = "message error";
    });
}

function showCountries() {
    countryContainer.innerHTML = "";

    for (var i = 0; i < countryList.length; i++) {
        var country = countryList[i];

        var capital = country.capital ? country.capital : "Not available";
        var region = country.region ? country.region : "Not available";
        var subregion = country.subregion ? country.subregion : "Not available";
        var population = country.population ? Number(country.population).toLocaleString() : "Not available";
        var area = country.area ? Number(country.area).toLocaleString() + " km²" : "Not available";
        var countryCode = country.alpha2Code ? country.alpha2Code : "Not available";
        var flag = country.flag ? country.flag : "🌍";
        var flagImage = country.flags && country.flags.svg ? country.flags.svg : "";

        var currency = "Not available";
        var languages = "Not available";

        if (country.currencies && country.currencies.length > 0) {
            var currencyList = [];
            for (var j = 0; j < country.currencies.length; j++) {
                currencyList.push(country.currencies[j].name);
            }
            currency = currencyList.join(", ");
        }

        if (country.languages && country.languages.length > 0) {
            var languageList = [];
            for (var k = 0; k < country.languages.length; k++) {
                languageList.push(country.languages[k].name);
            }
            languages = languageList.join(", ");
        }

        var flagHTML = '<div class="flag-emoji">' + flag + '</div>';
        if (flagImage != "") {
            flagHTML = '<img src="' + flagImage + '" alt="' + country.name + ' flag">';
        }

        var card = document.createElement("div");
        card.className = "country-card";

        card.innerHTML = '<div class="flag-area">' + flagHTML + '</div>' +
            '<div class="country-info">' +
            '<h3>' + country.name + '</h3>' +
            '<p><strong>Country Name:</strong> ' + country.name + '</p>' +
            '<p><strong>Population:</strong> ' + population + '</p>' +
            '<p><strong>Capital:</strong> ' + capital + '</p>' +
            '<p><strong>Region:</strong> ' + region + '</p>' +
            '<p><strong>Subregion:</strong> ' + subregion + '</p>' +
            '<p><strong>Currency:</strong> ' + currency + '</p>' +
            '<p><strong>Languages:</strong> ' + languages + '</p>' +
            '<p><strong>Country Code:</strong> ' + countryCode + '</p>' +
            '<p><strong>Area:</strong> ' + area + '</p>' +
            '<button class="details-button" onclick="showWeather(' + i + ')">More Details</button>' +
            '<div id="weather' + i + '"></div>' +
            '</div>';

        countryContainer.appendChild(card);
    }
}

function showWeather(index) {
    var country = countryList[index];
    var weatherDiv = document.getElementById("weather" + index);
    var capital = country.capital;

    if (!capital) {
        weatherDiv.innerHTML = '<div class="weather-box"><h4>Weather not available</h4><p>No capital city is listed for this country.</p></div>';
        return;
    }

    weatherDiv.innerHTML = '<div class="weather-box"><h4>Loading weather for ' + capital + '...</h4></div>';

    var geoURL = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(capital) + "&count=10&language=en&format=json";

    fetch(geoURL)
    .then(function(response) {
        return response.json();
    })
    .then(function(geoData) {
        if (!geoData.results || geoData.results.length == 0) {
            throw new Error("Capital location not found.");
        }

        var place = geoData.results[0];

        for (var i = 0; i < geoData.results.length; i++) {
            if (geoData.results[i].country_code == country.alpha2Code) {
                place = geoData.results[i];
                break;
            }
        }

        var latitude = place.latitude;
        var longitude = place.longitude;
        var weatherURL = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=auto";

        return fetch(weatherURL);
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(weatherData) {
        var current = weatherData.current;

        weatherDiv.innerHTML = '<div class="weather-box">' +
            '<h4>🌤 Current Weather - ' + capital + '</h4>' +
            '<p><strong>🌡️ Temperature:</strong> ' + current.temperature_2m + ' °C</p>' +
            '<p><strong>💧 Humidity:</strong> ' + current.relative_humidity_2m + '%</p>' +
            '<p><strong>💨 Wind Speed:</strong> ' + current.wind_speed_10m + ' km/h</p>' +
            '<p><strong>☁️ Weather:</strong> ' + getWeatherDescription(current.weather_code) + '</p>' +
            '<p><strong>Feels Like:</strong> ' + current.apparent_temperature + ' °C</p>' +
            '<p><strong>Precipitation:</strong> ' + current.precipitation + ' mm</p>' +
            '</div>';
    })
    .catch(function(error) {
        weatherDiv.innerHTML = '<div class="weather-box"><h4>Weather unavailable</h4><p>Could not find current weather for this capital. Please try again later.</p></div>';
    });
}

function getWeatherDescription(code) {
    if (code == 0) return "Clear sky";
    if (code == 1) return "Mainly clear";
    if (code == 2) return "Partly cloudy";
    if (code == 3) return "Cloudy / Overcast";
    if (code == 45 || code == 48) return "Fog";
    if (code >= 51 && code <= 57) return "Drizzle";
    if (code >= 61 && code <= 67) return "Rain";
    if (code >= 71 && code <= 77) return "Snow";
    if (code >= 80 && code <= 82) return "Rain showers";
    if (code >= 85 && code <= 86) return "Snow showers";
    if (code >= 95) return "Thunderstorm";
    return "Weather information";
}

countryInput.addEventListener("keypress", function(event) {
    if (event.key == "Enter") {
        searchCountry();
    }
});