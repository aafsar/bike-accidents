export interface RouteFormData {
  startAddress: string;
  endAddress: string;
  journeyDateTime: string;
}

export interface RiskResult {
  totalAccidentProbability: number;
  routeName: string;
  distanceMiles: number;
  durationMinutes: number;
  weather: {
    condition: string;
    temperatureF: number;
    windMph: number;
    visibility: number;
    precipitation: number;
  };
  riskiestIntersections: Array<{
    address: string;
    risk: number;
    location: {
      lat: number;
      lng: number;
    };
  }>;
  polyline: string;
}