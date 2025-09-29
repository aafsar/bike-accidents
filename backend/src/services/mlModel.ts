import { Intersection, WeatherData } from '../types';

export class MLModelService {
  private mlApiUrl: string;

  constructor() {
    this.mlApiUrl = process.env.ML_MODEL_API_URL || '';
    if (!this.mlApiUrl) {
      console.warn('ML Model API URL not configured - using mock predictions');
    }
  }

  async predictRisk(
    intersection: Intersection,
    weather: WeatherData,
    dateTime: Date
  ): Promise<number> {
    if (this.mlApiUrl) {
      try {
        return await this.callRealMLModel(intersection, weather, dateTime);
      } catch (error) {
        console.error('ML API error, falling back to mock:', error);
      }
    }

    return this.getMockPrediction(intersection, weather, dateTime);
  }

  private async callRealMLModel(
    intersection: Intersection,
    weather: WeatherData,
    dateTime: Date
  ): Promise<number> {
    return this.getMockPrediction(intersection, weather, dateTime);
  }

  private getMockPrediction(
    intersection: Intersection,
    weather: WeatherData,
    dateTime: Date
  ): number {
    // For demo: always return 0.1 probability
    return 0.1;
  }
}