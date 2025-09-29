# CycleSafe Demo Implementation Tasks

## Phase 1: Core Setup (Days 1-3)

### Day 1: Project Initialization
- [ ] 1. Create project folder structure:
  ```
  bike-accidents/
  ├── frontend/
  ├── backend/
  └── README.md
  ```
- [ ] 2. Initialize backend with Node.js and TypeScript
  ```bash
  cd backend && npm init -y
  npm install express cors dotenv
  npm install -D typescript @types/node @types/express nodemon ts-node
  ```
- [ ] 3. Initialize frontend with React and TypeScript
  ```bash
  npx create-react-app frontend --template typescript
  cd frontend && npm install axios @react-google-maps/api
  ```
- [ ] 4. Set up TypeScript configs for both projects
- [ ] 5. Create `.env.example` files:
  ```
  # Backend .env.example
  PORT=8080
  GOOGLE_MAPS_API_KEY=
  WEATHER_API_KEY=

  # Frontend .env.example
  REACT_APP_GOOGLE_MAPS_API_KEY=
  REACT_APP_API_URL=http://localhost:8080
  ```

### Day 2: API Keys & Basic Server
- [ ] 6. Create Google Cloud Platform account
- [ ] 7. Enable Google Maps JavaScript API
- [ ] 8. Enable Google Maps Directions API
- [ ] 9. Enable Google Maps Places API
- [ ] 10. Create and restrict API keys
- [ ] 11. Sign up for OpenWeatherMap free tier
- [ ] 12. Get weather API key
- [ ] 13. Create basic Express server:
  ```typescript
  // backend/src/index.ts
  - Health check endpoint
  - CORS configuration
  - Error handling middleware
  ```
- [ ] 14. Test server is running on http://localhost:8080

### Day 3: Frontend Foundation
- [ ] 15. Clean up React boilerplate
- [ ] 16. Install Material-UI or Tailwind CSS
  ```bash
  npm install @mui/material @emotion/react @emotion/styled
  ```
- [ ] 17. Create basic component structure:
  ```
  frontend/src/
  ├── components/
  │   ├── RouteForm.tsx
  │   ├── ResultsDisplay.tsx
  │   └── LoadingSpinner.tsx
  ├── services/
  │   └── api.ts
  └── types/
      └── index.ts
  ```
- [ ] 18. Set up basic layout with header
- [ ] 19. Create RouteForm component with basic inputs
- [ ] 20. Add date/time picker

## Phase 2: Integration (Days 4-6)

### Day 4: Google Maps Frontend Integration
- [ ] 21. Set up Google Maps loader
- [ ] 22. Create AddressInput component
- [ ] 23. Integrate Places Autocomplete for start address
- [ ] 24. Integrate Places Autocomplete for end address
- [ ] 25. Test autocomplete functionality
- [ ] 26. Add form validation
- [ ] 27. Implement form submission handler

### Day 5: Backend API Endpoints
- [ ] 28. Create POST /api/calculate-risk endpoint
- [ ] 29. Add request validation using Zod or Joi
- [ ] 30. Create Google Maps service:
  ```typescript
  // backend/src/services/googleMaps.ts
  - getDirections(origin, destination, mode)
  - extractIntersections(route)
  ```
- [ ] 31. Implement basic intersection detection:
  ```typescript
  // Look for steps with turn instructions
  // Extract start_location as intersection point
  ```
- [ ] 32. Test Google Maps integration
- [ ] 33. Create weather service:
  ```typescript
  // backend/src/services/weather.ts
  - getWeatherByLocation(lat, lng, timestamp)
  ```
- [ ] 34. Test weather API integration

### Day 6: Connect Frontend to Backend
- [ ] 35. Create API service in frontend:
  ```typescript
  // frontend/src/services/api.ts
  - calculateRisk(start, end, datetime)
  ```
- [ ] 36. Connect form submission to API
- [ ] 37. Add loading states
- [ ] 38. Implement error handling
- [ ] 39. Display basic results
- [ ] 40. Test full flow end-to-end

## Phase 3: Risk Calculation (Days 7-8)

### Day 7: ML Model Integration
- [ ] 41. Create ML model service interface:
  ```typescript
  interface MLModelService {
    predictRisk(intersection: Intersection): Promise<number>
  }
  ```
- [ ] 42. Implement mock ML model:
  ```typescript
  // Return realistic risk values based on:
  // - Time of day (higher risk at rush hours)
  // - Weather conditions (higher in rain/fog)
  // - Intersection complexity
  ```
- [ ] 43. Add batch processing for multiple intersections
- [ ] 44. Implement risk calculation algorithm:
  ```typescript
  // P(no_accident) = ∏(1 - p_i)
  // P(accident) = 1 - P(no_accident)
  ```
- [ ] 45. Format response with top risky intersections
- [ ] 46. Add journey summary (distance, duration, weather)

### Day 8: Enhanced Mock or Real ML
- [ ] 47. Either integrate real ML API or enhance mock:
  ```typescript
  // Enhanced mock considerations:
  // - Historical accident data patterns
  // - Road type classifications
  // - Traffic signal presence
  // - Number of lanes crossed
  ```
- [ ] 48. Add response caching (simple in-memory)
- [ ] 49. Test risk calculations with various routes
- [ ] 50. Optimize response times
- [ ] 51. Add comprehensive error handling

## Phase 4: Visualization (Days 9-10)

### Day 9: Map Visualization
- [ ] 52. Create MapDisplay component
- [ ] 53. Initialize Google Map in results view
- [ ] 54. Display route polyline on map
- [ ] 55. Add markers for intersections:
  ```typescript
  // Color code by risk level:
  // Green: < 1% risk
  // Yellow: 1-3% risk
  // Red: > 3% risk
  ```
- [ ] 56. Create custom marker icons
- [ ] 57. Add info windows with intersection details
- [ ] 58. Implement map controls and legend
- [ ] 59. Auto-fit map bounds to route

### Day 10: UI Polish & Testing
- [ ] 60. Style RouteForm with Material-UI
- [ ] 61. Create ResultsCard component
- [ ] 62. Add risk score visualization (gauge/progress bar)
- [ ] 63. Style intersection list with risk indicators
- [ ] 64. Add journey summary card
- [ ] 65. Implement responsive design
- [ ] 66. Add smooth transitions and animations
- [ ] 67. Create empty states and error messages
- [ ] 68. Test on mobile devices
- [ ] 69. Final bug fixes and adjustments
- [ ] 70. Prepare demo presentation

## Optional Enhancements (If Time Permits)

### Quick Wins
- [ ] Add "Use Current Location" button
- [ ] Save recent searches in localStorage
- [ ] Export results as JSON
- [ ] Add simple print stylesheet
- [ ] Dark mode toggle

### Advanced Features
- [ ] Alternative routes comparison
- [ ] Time-of-day risk comparison
- [ ] Route risk heatmap overlay
- [ ] Intersection street view integration
- [ ] Share results via URL

## Testing Checklist

### Before Demo
- [ ] Test with various route lengths (short, medium, long)
- [ ] Test with invalid addresses
- [ ] Test API error scenarios
- [ ] Verify mobile responsiveness
- [ ] Check loading states
- [ ] Validate risk calculations
- [ ] Test in different browsers
- [ ] Ensure smooth user flow

## Deployment (Optional)

### Quick Deployment
- [ ] Deploy frontend to Vercel/Netlify
- [ ] Deploy backend to Railway/Render
- [ ] Update environment variables
- [ ] Update CORS settings
- [ ] Test production endpoints

## Documentation

### Minimal Docs Needed
- [ ] README with setup instructions
- [ ] API endpoint documentation
- [ ] Environment variables list
- [ ] Sample .env files
- [ ] Basic troubleshooting guide

## Demo Preparation

### For Presentation
- [ ] Prepare 3-5 example routes
- [ ] Document known limitations
- [ ] Create slide deck if needed
- [ ] Practice demo flow
- [ ] Prepare for common questions

## Notes

- **Priority**: Focus on core functionality first, polish later
- **Mock First**: Use mock data until integrations work
- **Iterative**: Test each component before moving forward
- **Simple**: Don't over-engineer for a demo
- **Visual**: The map visualization sells the concept

## Success Criteria

✅ User can input start/end addresses with autocomplete
✅ System fetches route from Google Maps
✅ Intersections are identified along the route
✅ Weather data is retrieved for journey time
✅ Risk scores are calculated for each intersection
✅ Results are displayed clearly with map visualization
✅ Application handles errors gracefully
✅ Demo runs smoothly without crashes