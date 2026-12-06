# Weather Dashboard

A responsive and interactive weather dashboard built with **React, TypeScript, and Material UI**. It provides current weather conditions, multi-day forecasts, and historical temperature data through a clean and user-friendly interface.

![Weather Dashboard – Light Mode](./screenshots/dashboard-english-light.png)

![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Material UI](https://img.shields.io/badge/MUI-Material%20UI-007FFF?logo=mui&logoColor=white)

## Live Demo

[**View Live Demo**](https://weather-dashboard-vert.vercel.app/)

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

![Dashboard – Light Mode](./screenshots/dashboard-english-light.png)

### Dashboard – Dark Mode

![Dashboard – Dark Mode](./screenshots/dashboard-english-dark.png)

### Persian Interface – RTL

![Persian Dashboard – Light Mode](./screenshots/dashboard-persian-light.png)

![Persian Dashboard – Dark Mode](./screenshots/dashboard-persian-dark.png)

### Login Page

![Login Page](./screenshots/login-english-light.png)

### Mobile View

![Mobile Dashboard](./screenshots/dashboard-mobile.png)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/nrgfront/weather-dashboard.git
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
