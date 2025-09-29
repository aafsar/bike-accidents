# CycleSafe - Bicycle Route Risk Calculator

A web application that calculates accident risk probabilities for bicycle routes using Google Maps, weather data, and machine learning predictions.

## Features

- 🚴 Calculate risk scores for bicycle routes
- 📍 Google Maps integration with autocomplete
- 🌦️ Real-time weather data integration
- 📊 Risk visualization for dangerous intersections
- 📱 Responsive design for mobile and desktop

## Tech Stack

- **Frontend**: React, TypeScript, Material-UI, Google Maps API
- **Backend**: Node.js, Express, TypeScript
- **APIs**: Google Maps (Directions & Places), OpenWeatherMap

## Prerequisites

Before running the application, you need:

1. Node.js (v14 or higher)
2. npm or yarn
3. Google Cloud Platform account with the following APIs enabled:
   - Maps JavaScript API
   - Directions API
   - Places API
4. OpenWeatherMap API key (free tier is sufficient)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd bike-accidents
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your API keys:
# - GOOGLE_MAPS_API_KEY=your_google_maps_key
# - WEATHER_API_KEY=your_openweather_key

# Run the backend server
npm run dev
```

The backend will start on http://localhost:8080

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your Google Maps API key:
# - REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_key

# Run the frontend
npm start
```

The frontend will start on http://localhost:3000

## Using the Application

1. Open http://localhost:3000 in your browser
2. Enter a starting address (autocomplete will help)
3. Enter a destination address
4. Select the date and time for your journey
5. Click "Calculate Risk" to get your route analysis

## API Endpoints

### Backend API

- `GET /health` - Health check endpoint
- `POST /api/calculate-risk` - Calculate risk for a route

Request body:
```json
{
  "startAddress": "string",
  "endAddress": "string",
  "journeyDateTime": "ISO 8601 date string"
}
```

## Project Structure

```
bike-accidents/
├── backend/
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   ├── types/        # TypeScript types
│   │   └── index.ts      # Server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── services/     # API services
│   │   ├── types/        # TypeScript types
│   │   └── App.tsx       # Main app component
│   └── package.json
└── README.md
```

## Development Mode Features

The application includes mock data fallbacks for development:
- Mock routes when Google Maps API is unavailable
- Mock weather data when Weather API is unavailable
- Sophisticated mock ML predictions based on:
  - Time of day (rush hours have higher risk)
  - Weather conditions (rain/fog increases risk)
  - Intersection complexity
  - Day of week

## Troubleshooting

### Backend not connecting
- Ensure backend is running on port 8080
- Check that CORS is properly configured
- Verify API keys are set in .env

### Google Maps not loading
- Verify API key is correct and has proper permissions
- Check that billing is enabled on Google Cloud Platform
- Ensure Places and Directions APIs are enabled

### No autocomplete suggestions
- Verify Places API is enabled
- Check browser console for API errors
- Ensure API key has proper domain restrictions

## Future Enhancements

- [ ] Map visualization with route overlay
- [ ] Risk heatmap along the route
- [ ] Alternative route suggestions
- [ ] Historical risk data
- [ ] User accounts and saved routes
- [ ] Real ML model integration
- [ ] Mobile app version

## License

MIT

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.