import axios from 'axios';
import { DirectionsRoute, Intersection, LatLng } from '../types';

export class GoogleMapsService {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.GOOGLE_MAPS_API_KEY || '';
    if (!this.apiKey) {
      console.warn('Google Maps API key not configured - using mock data');
    }
  }

  async getDirections(origin: string, destination: string): Promise<DirectionsRoute> {
    if (!this.apiKey) {
      return this.getMockRoute(origin, destination);
    }

    try {
      const response = await axios.get(
        'https://maps.googleapis.com/maps/api/directions/json',
        {
          params: {
            origin,
            destination,
            mode: 'bicycling',
            key: this.apiKey,
            alternatives: false
          }
        }
      );

      if (response.data.status !== 'OK') {
        throw new Error(`Google Maps API error: ${response.data.status}`);
      }

      return response.data.routes[0];
    } catch (error) {
      console.error('Error fetching directions:', error);
      return this.getMockRoute(origin, destination);
    }
  }

  async extractIntersections(route: DirectionsRoute): Promise<Intersection[]> {
    const intersections: Intersection[] = [];

    route.legs[0].steps.forEach((step, index) => {
      if (this.isIntersection(step)) {
        const complexity = this.calculateComplexity(step);
        intersections.push({
          location: step.start_location,
          address: this.extractAddress(step.html_instructions),
          complexity,
          hasTrafficSignals: this.hasTrafficSignals(step.html_instructions)
        });
      }
    });

    if (intersections.length === 0 && route.legs[0].steps.length > 0) {
      const midStep = route.legs[0].steps[Math.floor(route.legs[0].steps.length / 2)];
      intersections.push({
        location: midStep.start_location,
        address: 'Sample intersection',
        complexity: 'medium',
        hasTrafficSignals: false
      });
    }

    return intersections;
  }

  private isIntersection(step: any): boolean {
    const maneuvers = ['turn-left', 'turn-right', 'roundabout', 'merge', 'fork'];
    return step.maneuver && maneuvers.some(m => step.maneuver.includes(m));
  }

  private calculateComplexity(step: any): 'low' | 'medium' | 'high' {
    const instructions = step.html_instructions?.toLowerCase() || '';

    if (instructions.includes('roundabout') || instructions.includes('merge')) {
      return 'high';
    }
    if (instructions.includes('turn') && instructions.includes('traffic')) {
      return 'medium';
    }
    return 'low';
  }

  private extractAddress(instructions: string): string {
    const cleaned = instructions.replace(/<[^>]*>/g, '');
    const match = cleaned.match(/onto (.+?)(?:\s|$)/);
    return match ? match[1] : cleaned.substring(0, 50);
  }

  private hasTrafficSignals(instructions: string): boolean {
    return instructions.toLowerCase().includes('light') ||
           instructions.toLowerCase().includes('signal');
  }

  private getMockRoute(origin: string, destination: string): DirectionsRoute {
    return {
      summary: 'Mock Route',
      legs: [{
        distance: { value: 5000, text: '5.0 km' },
        duration: { value: 900, text: '15 mins' },
        start_location: { lat: 37.7749, lng: -122.4194 },
        end_location: { lat: 37.7849, lng: -122.4094 },
        steps: [
          {
            html_instructions: 'Head north on Market St',
            start_location: { lat: 37.7749, lng: -122.4194 },
            end_location: { lat: 37.7759, lng: -122.4184 }
          },
          {
            html_instructions: 'Turn left onto Van Ness Ave',
            start_location: { lat: 37.7759, lng: -122.4184 },
            end_location: { lat: 37.7769, lng: -122.4194 },
            maneuver: 'turn-left'
          },
          {
            html_instructions: 'Turn right onto Geary Blvd',
            start_location: { lat: 37.7769, lng: -122.4194 },
            end_location: { lat: 37.7849, lng: -122.4094 },
            maneuver: 'turn-right'
          }
        ]
      }],
      overview_polyline: {
        points: '_p~iF~ps|U_ulLnnqC_mqNvxq`@'
      }
    };
  }
}