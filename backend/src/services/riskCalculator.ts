import { GoogleMapsService } from './googleMaps';
import { WeatherService } from './weather';
import { MLModelService } from './mlModel';
import { Intersection, RiskResult } from '../types';

export async function calculateRisk(
  startAddress: string,
  endAddress: string,
  journeyDateTime: Date
): Promise<RiskResult> {
  try {
    console.log(`Calculating risk for route from ${startAddress} to ${endAddress}`);

    const googleMaps = new GoogleMapsService();
    const weather = new WeatherService();
    const mlModel = new MLModelService();

    const route = await googleMaps.getDirections(startAddress, endAddress);

    const intersections = await googleMaps.extractIntersections(route);
    console.log(`Found ${intersections.length} intersections`);

    const weatherData = await weather.getWeatherByLocation(
      route.legs[0].start_location,
      journeyDateTime
    );

    const intersectionRisks = await Promise.all(
      intersections.map(async (intersection) => {
        const risk = await mlModel.predictRisk(intersection, weatherData, journeyDateTime);
        return {
          ...intersection,
          risk
        };
      })
    );

    const noAccidentProbability = intersectionRisks.reduce(
      (prob, intersection) => prob * (1 - intersection.risk),
      1
    );
    const totalAccidentProbability = 1 - noAccidentProbability;

    const riskiestIntersections = intersectionRisks
      .sort((a, b) => b.risk - a.risk)
      .slice(0, 5)
      .map(intersection => ({
        address: intersection.address,
        risk: intersection.risk,
        location: intersection.location
      }));

    return {
      totalAccidentProbability,
      routeName: route.summary || 'Route',
      distanceMiles: route.legs[0].distance.value / 1609.34,
      durationMinutes: route.legs[0].duration.value / 60,
      weather: weatherData,
      riskiestIntersections,
      polyline: route.overview_polyline.points
    };
  } catch (error) {
    console.error('Error in risk calculation:', error);
    throw error;
  }
}