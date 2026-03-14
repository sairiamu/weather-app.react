# Weather App

A beautiful and naturalistic weather application built with React and Vite. Get instant weather information for any city worldwide, and explore the regions of Tanzania.

## Features

- **Real-time Weather Data**: Fetches current weather from OpenWeather API
- **Search Functionality**: Search for weather by city name
- **Tanzania Explorer**: Discover and learn about different regions of Tanzania
- **Responsive Design**: Beautiful, nature-inspired UI with smooth animations
- **Floating Button Animation**: Eye-catching explore button with floating effect

## Technologies Used

- React 19
- Vite
- OpenWeather API
- CSS3 with animations

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/weather-app.git
   cd weather-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Get an API key from [OpenWeather](https://openweathermap.org/api) and add it to `.env`:

   ```
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## Usage

- Enter a city name in the search field and press Enter or click "get weather"
- Toggle between weather view and Tanzania regions explorer using the floating button
- Explore different regions of Tanzania with detailed information

## Project Structure

```
src/
├── components/
│   ├── CityCard.jsx      # Displays weather information
│   ├── NotFound.jsx      # 404 component
│   ├── SearchField.jsx   # Search input component
│   ├── comps.css         # Component styles
│   └── pages/
│       └── TzRegions.jsx # Tanzania regions explorer
├── App.jsx               # Main app component
├── App.css               # App styles
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Weather data provided by [OpenWeather](https://openweathermap.org/)
- Tanzania region information from various sources
- Icons and styling inspired by nature themes
