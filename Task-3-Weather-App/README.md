
# 🌦️ Real-Time Weather Forecast & Climate Telemetry App

## 📌 Project Overview

The Real-Time Weather Forecast & Climate Telemetry App is a responsive web application developed using HTML, CSS, and JavaScript.

It allows users to search for any city and view its current weather conditions along with a five-day weather forecast. The application retrieves real-time weather information using the OpenWeatherMap API.

## 🎯 Project Objectives

- To provide real-time weather information.
- To allow users to search weather by city name.
- To display important weather parameters in a simple interface.
- To provide a five-day weather forecast.
- To create a responsive application for desktop and mobile devices.

## 🛠️ Technologies Used

- HTML5 – Structure of the application.
- CSS3 – Styling and responsive design.
- JavaScript – Application functionality.
- Fetch API – Retrieving weather data.
- OpenWeatherMap API – Real-time weather information.
- Visual Studio Code – Development environment.
- GitHub – Project hosting and version control.

## ✨ Features

### 1. City Search
Users can enter a city name to retrieve its weather information.

### 2. Current Weather Information
Displays:
- City name and country
- Current temperature in Celsius
- Weather condition
- Weather icons

### 3. Weather Details
Displays important weather parameters:
- Humidity (%)
- Wind speed (km/h)
- Atmospheric pressure (hPa)

### 4. Five-Day Weather Forecast
Provides upcoming weather information with:
- Day name
- Weather icon
- Temperature
- Weather description

### 5. Dynamic Background
The background gradient changes according to weather conditions.

### 6. Loading and Error Handling
Displays loading messages while fetching data and error messages when a city cannot be found or a request fails.

### 7. Responsive Design
The application adjusts its layout for desktop, tablet, and mobile screens.

## 📂 Project Structure

```text
Task-3-Weather-App/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ Installation and Setup

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Obtain an API key from OpenWeatherMap.
4. Open the `script.js` file.
5. Add your API key:

```javascript
const API_KEY = "YOUR_API_KEY";
```

6. Save all the files.
7. Open `index.html` using the Live Server extension.

## 🔄 How the Application Works

1. The user enters a city name.
2. JavaScript receives the search input.
3. The Fetch API sends a request to OpenWeatherMap.
4. The API returns current weather and forecast data.
5. JavaScript processes the received information.
6. The weather details are displayed on the webpage.
7. The background changes based on the weather condition.

## 🌐 API Integration

**API Provider:** OpenWeatherMap

The application uses:

- Current Weather Data API
- 5 Day / 3 Hour Forecast API

The API provides temperature, humidity, wind speed, pressure, weather conditions, and forecast information.

## 📱 Responsive Design

The application uses CSS Grid, Flexbox, and media queries to provide a user-friendly interface across different screen sizes.

## 🚀 Future Enhancements

- Weather forecast charts.
- Automatic current-location weather detection.
- Sunrise and sunset information.
- Temperature unit conversion.
- Search history and favorite cities.


