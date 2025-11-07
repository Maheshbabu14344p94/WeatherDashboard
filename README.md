.

🧾 README.md
# 🌦️ Weather Analytics Dashboard

A **professional, interactive, and visually stunning Weather Analytics Dashboard** built using **React**, **Redux Toolkit**, and the **OpenWeather API**.  
This dashboard provides real-time weather insights, forecasts, and data visualizations to help users understand both short-term and long-term weather patterns — with a sleek, animated UI.

---

## 🚀 Features

✅ **Real-Time Weather Data**
- Fetches live weather details for multiple cities using the OpenWeatherMap API.

✅ **5–7 Day Forecast**
- Displays detailed forecasts with charts powered by Recharts.

✅ **Interactive Charts**
- Visualizes temperature, wind, and humidity trends in dynamic line charts.

✅ **Smart Search**
- Quickly search for any city and fetch weather instantly.

✅ **Favorites & Persistent State**
- Save your favorite cities using Redux state management.

✅ **Beautiful Modern UI**
- Gradient backgrounds, smooth hover effects, and glassmorphism design.

✅ **Responsive Design**
- Works seamlessly on mobile, tablet, and desktop devices.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-------------|----------|
| ⚛️ **React 18** | Frontend framework |
| 🧠 **Redux Toolkit** | State management |
| 📊 **Recharts** | Weather data visualizations |
| 💄 **Bootstrap 5 + React Bootstrap** | UI components and styling |
| 🌐 **Axios** | API requests |
| ☁️ **OpenWeatherMap API** | Real-time weather data |

---

## 📁 Folder Structure



weather-dashboard/
├── public/
├── src/
│ ├── api/
│ │ └── weatherApi.js
│ ├── app/
│ │ └── store.js
│ ├── components/
│ │ ├── Dashboard.jsx
│ │ ├── CityCard.jsx
│ │ ├── DetailModal.jsx
│ │ ├── SearchBar.jsx
│ │ └── Charts/
│ │ └── TemperatureChart.jsx
│ ├── features/
│ │ ├── weather/
│ │ │ ├── weatherSlice.js
│ │ │ └── weatherThunks.js
│ │ └── ui/
│ │ └── uiSlice.js
│ ├── hooks/
│ │ └── useInterval.js
│ ├── utils/
│ │ └── units.js
│ ├── App.jsx
│ ├── index.js
│ └── index.css
├── .env
├── package.json
└── README.md


---

## 🔑 Environment Setup

1️⃣ **Create an `.env` file** in the root of your project.

Add your OpenWeather API key like this:



REACT_APP_WEATHER_API_KEY=2cb9728ce6047f5cb864ffb124d7ff61


> ⚠️ Never commit `.env` to GitHub — it should stay private.

---

## 🧩 Installation & Running Locally

```bash
# Clone the repository
git clone https://github.com/<your-username>/weather-dashboard.git

# Move into the project folder
cd weather-dashboard

# Install dependencies
npm install

# Start the development server
npm start


Then open 👉 http://localhost:3000
 in your browser.