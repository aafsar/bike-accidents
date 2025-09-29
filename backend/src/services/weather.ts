import axios from 'axios';
import { WeatherData, LatLng } from '../types';

export class WeatherService {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.WEATHER_API_KEY || '';
    if (!this.apiKey) {
      console.warn('Weather API key not configured - using mock data');
    }
  }

  async getWeatherByLocation(location: LatLng, dateTime: Date): Promise<WeatherData> {
    if (!this.apiKey) {
      return this.getMockWeather(dateTime);
    }

    try {
      const response = await axios.get(
        'https://api.openweathermap.org/data/2.5/weather',
        {
          params: {
            lat: location.lat,
            lon: location.lng,
            appid: this.apiKey,
            units: 'imperial'
          }
        }
      );

      const data = response.data;

      return {
        condition: data.weather[0].main,
        temperatureF: Math.round(data.main.temp),
        windMph: Math.round(data.wind.speed),
        visibility: data.visibility / 1000,
        precipitation: data.rain ? data.rain['1h'] || 0 : 0
      };
    } catch (error) {
      console.error('Error fetching weather:', error);
      return this.getMockWeather(dateTime);
    }
  }

  private getMockWeather(dateTime: Date): WeatherData {
    // For demo: always return CLEAR weather
    // Possible categories: CLEAR, CLOUDY, RAIN, SNOW, UNKNOWN
    return {
      condition: 'CLEAR',
      temperatureF: 72,
      windMph: 8,
      visibility: 10,
      precipitation: 0
    };
  }
}