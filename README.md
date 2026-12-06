# Weather Dashboard

A responsive and interactive weather dashboard built with **React, TypeScript, and Material UI**. It provides current weather conditions, multi-day forecasts, and historical temperature data through a clean and user-friendly interface.

\<p align="center">   \<img src="screenshots/dashboard-english-light.png" alt="Weather Dashboard – Light Mode" width="100%" /> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white](https://img.shields.io/badge/React-19-61DAFB?logo=react\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white](https://img.shields.io/badge/Vite-7-646CFF?logo=vite\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/MUI-Material%20UI-007FFF?logo=mui&logoColor=white](https://img.shields.io/badge/MUI-Material%20UI-007FFF?logo=mui\&logoColor=white)" /> \</p>

## Live Demo

[**View Live Demo**](YOUR_DEPLOYED_URL)

## Features

- **Current Weather:** View current weather conditions for selected cities.
- **City Search:** Search for cities and retrieve their weather information.
- **Weather Forecast:** Explore upcoming daily weather conditions.
- **Temperature Charts:** Visualize historical temperature data through interactive charts.
- **Historical Weather Data:** Retrieve monthly historical temperature information.
- **Authentication UI:** Login and logout functionality with a username.
- **Internationalization:** Persian and English language support.
- **RTL / LTR Layout:** Automatic layout direction adjustment based on the selected language.
- **Dark & Light Mode:** Switch between light and dark themes.
- **Persistent Settings:** Save language and theme preferences.
- **Responsive Design:** Adapted for desktop, tablet, and mobile screens.
- **Loading & Error States:** Provide feedback while fetching data and when requests fail.

## Technologies

- React
- TypeScript
- Vite
- Material UI (MUI)
- React Router
- Axios
- Recharts
- i18next
- react-i18next
- Emotion
- Stylis RTL Plugin
- ESLint

## APIs

This project uses the following APIs:

- [Open-Meteo Forecast API](https://open-meteo.com/en/docs) – Current weather and forecast data.
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) – City search and geographical coordinates.
- [NASA POWER API](https://power.larc.nasa.gov/) – Historical meteorological data.

## Screenshots

### Dashboard – Light Mode

\<p align="center">   \<img src="screenshots/dashboard-english-light.png" alt="Dashboard – Light Mode" width="100%" /> \</p>

### Dashboard – Dark Mode

\<p align="center">   \<img src="screenshots/dashboard-english-dark.png" alt="Dashboard – Dark Mode" width="100%" /> \</p>

### Persian Interface – RTL

\<p align="center">   \<img src="screenshots/dashboard-persian-light.png" alt="Persian Dashboard – RTL Light Mode" width="100%" /> \</p>

\<p align="center">   \<img src="screenshots/dashboard-persian-dark.png" alt="Persian Dashboard – RTL Dark Mode" width="100%" /> \</p>

### Login Page

\<p align="center">   \<img src="screenshots/login-english-light.png" alt="Login Page" width="100%" /> \</p>

### Mobile View

\<p align="center">   \<img src="screenshots/dashboard-mobile.png" alt="Weather Dashboard – Mobile View" width="390" /> \</p>

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd weather-dashboard
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
weather-dashboard/
├── public/
├── screenshots/
│   ├── login-english-light.png
│   ├── dashboard-english-light.png
│   ├── dashboard-english-dark.png
│   ├── dashboard-persian-light.png
│   ├── dashboard-persian-dark.png
│   └── dashboard-mobile.png
├── src/
│   ├── api/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── i18n/
│   ├── pages/
│   ├── theme/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

## Performance

The production build was tested using Google Lighthouse.

| Category       | Score |
| -------------- | ----: |
| Performance    |    97 |
| Accessibility  |   100 |
| Best Practices |   100 |
| SEO            |   100 |

## License

This project was developed as a frontend development task for portfolio and technical evaluation purposes.
