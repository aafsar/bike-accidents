export interface LatLng {
  lat: number;
  lng: number;
}

export interface Intersection {
  location: LatLng;
  address: string;
  complexity: 'low' | 'medium' | 'high';
  hasTrafficSignals?: boolean;
}

export interface WeatherData {
  condition: string;
  temperatureF: number;
  windMph: number;
  visibility: number;
  precipitation: number;
}

export interface RiskResult {
  totalAccidentProbability: number;
  routeName: string;
  distanceMiles: number;
  durationMinutes: number;
  weather: WeatherData;
  riskiestIntersections: Array<{
    address: string;
    risk: number;
    location: LatLng;
  }>;
  polyline: string;
}

export interface DirectionsRoute {
  summary?: string;
  legs: Array<{
    distance: { value: number; text: string };
    duration: { value: number; text: string };
    start_location: LatLng;
    end_location: LatLng;
    steps: Array<{
      html_instructions: string;
      start_location: LatLng;
      end_location: LatLng;
      maneuver?: string;
    }>;
  }>;
  overview_polyline: {
    points: string;
  };
}