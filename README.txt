COUNTRY & WEATHER WEBSITE
=================================

PROJECT FILES
-------------
index.html  - Website structure, navbar, search section, about section and footer.
style.css   - Professional responsive website design.
script.js   - Country search, country cards and live weather functions.

HOW TO RUN
----------
1. Extract the ZIP file.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not installed.
4. Right-click index.html and choose "Open with Live Server".
5. Search for Bangladesh, Japan, France, Canada, etc.
6. Click More Details to see current weather in that country's capital.

NO API KEY IS REQUIRED.

COUNTRY API
-----------
This project uses countries.dev:
https://countries.dev/

The API provides country name, flag, population, capital, region,
subregion, currency, languages, country code and area. It is a public
REST API with no API key requirement and supports browser CORS.

IMPORTANT:
The assignment mentions https://restcountries.com/. The current REST
Countries v5 API requires an API key. To keep this project runnable
without registration or a private key, this version uses countries.dev
as a no-key REST country-data alternative while displaying the same
types of country information required by the assignment.

WEATHER API
-----------
Open-Meteo Geocoding API:
https://open-meteo.com/en/docs/geocoding-api

Open-Meteo Forecast API:
https://open-meteo.com/en/docs

The weather API does not require an API key. Weather is fetched when
the More Details button is clicked and shows:
- Temperature
- Humidity
- Wind speed
- Weather condition
- Feels-like temperature
- Precipitation

EXAMPLE
-------
Search: Bangladesh

The country card displays:
- Flag
- Country Name
- Population
- Capital
- Region
- Subregion
- Currency
- Languages
- Country Code
- Area

Click More Details to load current weather for Dhaka.

NOTE
----
Population values come from the API and may differ from sample values
because population datasets are updated over time. Weather values are
live and can change throughout the day.
