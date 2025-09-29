# Web App Structure: Biker Accident Probability Calculator

This document outlines the technical structure and plan for a web application that calculates the probability of an accident for a planned bicycle route.

---

## 1. High-Level System Architecture

The system is designed with a client-server architecture that interfaces with several external services to gather data and compute risk.



[Image of a web app architecture diagram]


The primary data flow is as follows:
1.  **Client (Browser):** The user submits their route details.
2.  **Your Backend Server:** Acts as the central orchestrator. It receives the client request, calls all necessary external APIs, performs calculations, and returns a single result.
3.  **External Services:**
    * **Google Maps API:** Fetches detailed route information, including the sequence of steps and turns.
    * **Weather API:** Provides weather forecast data for the specified journey time.
    * **Your ML Model API:** A dedicated endpoint that provides an accident probability for a single intersection given specific conditions.

---

## 2. Frontend Plan (Client-Side)

The frontend is a single-page application focused on simple data entry and clear results presentation.

### Technology Suggestions
* **Framework:** React, Vue, or Svelte for efficient state management.
* **Styling:** Tailwind CSS for rapid UI development.
* **Maps Integration:** Google Maps Places Library for JavaScript to enable address autocomplete.

### UI Components
* **Route Input Form:**
    * `startAddress`: Text input with Google Maps Autocomplete.
    * `endAddress`: Text input with Google Maps Autocomplete.
    * `journeyDateTime`: A date and time picker.
    * `planButton`: Submits the form; disabled until all fields are valid.
    * `loadingIndicator`: A spinner/message shown during backend processing.
    * `errorMessage`: A container for displaying errors from the server.
* **Results Display:**
    * `totalProbabilityScore`: A prominent display of the final risk score (e.g., "2.5% risk").
    * `riskBreakdown`: A list of the top 3-5 riskiest intersections on the route.
    * `journeySummary`: A summary of conditions (e.g., "Trip of 5.2 miles, expecting light rain").

---

## 3. Backend Plan (Server-Side)

The backend houses the core logic, orchestrating API calls and performing the final probability calculation.

### Technology Suggestions
* **Node.js (Express/Fastify):** Ideal for handling many concurrent I/O operations (API calls).
* **Python (Flask/FastAPI):** An excellent choice, especially if the ML model is also Python-based.

### API Endpoint Definition
A single endpoint will handle all requests: `POST /api/calculate-risk`

* **Request Body (JSON):**
    ```json
    {
      "startAddress": "1600 Amphitheatre Parkway, Mountain View, CA",
      "endAddress": "1 Infinite Loop, Cupertino, CA",
      "journeyTimestamp": 1732352400
    }
    ```
* **Success Response (JSON):**
    ```json
    {
      "totalAccidentProbability": 0.025,
      "routeName": "US-101 S",
      "distanceMiles": 10.8,
      "durationMinutes": 15,
      "weather": {
        "condition": "Light Rain",
        "temperatureF": 55,
        "windMph": 12
      },
      "riskiestIntersections": [
        {
          "intersection": "Intersection of US-101 & CA-85",
          "probability": 0.008
        },
        {
          "intersection": "Intersection of De La Cruz Blvd & Trimble Rd",
          "probability": 0.005
        }
      ]
    }
    ```

### Backend Service Logic (Step-by-Step)
1.  **Validate Request:** Receive the `POST` request and validate the JSON body.
2.  **Get Route from Google Maps:**
    * Call the **Google Maps Directions API** with the origin, destination, and `mode: 'BICYCLING'`.
    * **Extracting Intersections:** This is a critical step. Parse the `steps` array from the API response. An intersection is identified by a step with `html_instructions` like "Turn left onto..." or "Turn right onto...". The `start_location` of that step provides the coordinates.
    * Compile an array of intersection objects to be processed.
3.  **Get Weather Data:**
    * Use the start location's coordinates and the `journeyTimestamp`.
    * Call a forecast-enabled weather API (e.g., OpenWeatherMap) to get `precipitation`, `visibility`, `wind_speed`, etc.
4.  **Calculate Probabilities for Each Intersection:**
    * Loop through the array of intersections.
    * For each one, make a parallel API call to your ML model endpoint with the intersection's data, timestamp, and the fetched weather conditions.
5.  **Calculate Total Journey Probability:**
    * The total probability is calculated by finding the probability of *no accident* occurring and subtracting it from 1.
    > `P(NoAccident_Total) = (1 - p_1) * (1 - p_2) * ... * (1 - p_n)`
    >
    > `P(Accident_Total) = 1 - P(NoAccident_Total)`
    >
    > Where `p_i` is the accident probability for intersection `i`.
6.  **Construct and Send Response:** Assemble the final JSON object as defined above and send it back to the client.

---

## 4. Key Challenges and Considerations

* **API Costs & Rate Limiting:** Each user request can trigger many API calls. Monitor usage closely and implement caching where possible.
* **Defining an "Intersection":** The logic for parsing Google Maps' `steps` must be robust to handle different types of routes and instructions accurately.
* **Performance/Latency:** Use parallel processing (e.g., `Promise.all` in JavaScript) for the calls to your ML model to minimize wait times for the user.
* **User Experience of Probability:** Presenting risk requires careful design. Frame the result as a "Risk Score" or provide context to avoid scaring users, making the tool actionable rather than just alarming.
