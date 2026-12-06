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

- React 19
- TypeScript 6
- Vite 8
- Material UI 9
- React Router 7
- Axios
- Recharts 3
- i18next
- ESLint 10

## Dependencies

### Main Dependencies

| Package | Purpose |
|---|---|
| `react` & `react-dom` | Building the user interface |
| `@mui/material` | UI components and Material Design |
| `@mui/icons-material` | Material UI icons |
| `@emotion/react` & `@emotion/styled` | Styling engine for MUI |
| `@emotion/cache` | Managing styling cache |
| `react-router-dom` | Application routing |
| `axios` | HTTP requests to external APIs |
| `recharts` | Interactive weather charts |
| `i18next` & `react-i18next` | Internationalization |
| `stylis` & `stylis-plugin-rtl` | RTL layout and styling support |
| `@meteocons/svg-static` | Weather icons |
| `@fontsource/roboto` | Roboto font |

### Development Dependencies

| Package | Purpose |
|---|---|
| `typescript` | Static type checking |
| `vite` | Development server and production build |
| `@vitejs/plugin-react` | React integration with Vite |
| `eslint` | Code quality and linting |
| `typescript-eslint` | TypeScript support for ESLint |
| `eslint-plugin-react-hooks` | React Hooks linting rules |
| `eslint-plugin-react-refresh` | React Fast Refresh linting |
| `@types/react` & `@types/react-dom` | React TypeScript definitions |
| `@types/node` | Node.js TypeScript definitions |
| `globals` | Global variables for ESLint |
| `@eslint/js` | ESLint JavaScript configuration |

All dependencies are listed in `package.json` and can be installed with:

```bash
npm install
```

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

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Runs TypeScript checks and builds the project for production |
| `npm run lint` | Runs ESLint to check code quality |
| `npm run preview` | Previews the production build locally |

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
