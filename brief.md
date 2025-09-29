# Project Brief: CycleSafe Route Risk Calculator

### **Date:** September 28, 2025
### **Subject:** Project Onboarding for CycleSafe Application

---

## 1. Project Vision & Goal 🚲

We're building **CycleSafe**, a web application designed to make cycling safer. The goal is to give cyclists a simple way to understand the potential risks of a planned route before they ride. By inputting a start point, an endpoint, and a travel time, users will get an estimated "accident probability score," helping them make more informed decisions.

---

## 2. Core Functionality (What We're Building)

From the user's perspective, the application is very straightforward:

1.  **Input:** The user visits our website and sees a simple form to enter:
    * A **starting address** (with Google Maps Autocomplete).
    * An **ending address** (with Google Maps Autocomplete).
    * The **date and time** they plan to ride.
2.  **Process:** They click a "**Calculate Risk**" button.
3.  **Output:** The app displays the results, including:
    * An overall **risk score** for the trip.
    * A summary of journey conditions (distance, expected weather).
    * A list of the **riskiest intersections** along their route.

---

## 3. High-Level Architecture ⚙️

The system has three main parts you'll be working with:

* **Frontend:** A simple web interface (likely built in **React** or **Vue**) that the user interacts with.
* **Backend:** A server (likely built in **Node.js** or **Python**) that does all the heavy lifting and acts as the "brain" of our application.
* **External APIs:** Our backend will talk to other services to get the data it needs:
    * **Google Maps API:** To get the bicycle route and identify all the intersections.
    * **A Weather API:** To get the weather forecast for the time of the trip.
    * **Our Machine Learning (ML) Model API:** A pre-built model that predicts accident probability for a *single intersection*. **Note:** You will not be responsible for building this model, only for calling its API.

---

## 4. Your Key Tasks and Responsibilities ✅

Your role will be to help build and connect the frontend and backend components. We'll break the work down into manageable tasks.

### Frontend Tasks
* Set up a new frontend project using a modern framework like **React** (with Create React App) or **Vue**.
* Build the main UI component: the input form with fields for start, end, and date/time.
* Integrate the **Google Maps Places Autocomplete** library into the address fields.
* Write the logic to send the form data to our backend API when the user clicks the button.
* Create components to display the results, including **loading** and **error** states.

### Backend Tasks
* Set up a new server project using a framework like **Express** (Node.js) or **Flask** (Python).
* Create the main API endpoint (`POST /api/calculate-risk`) that receives data from the frontend.
* Inside that endpoint, write the logic to:
    1.  Call the **Google Maps Directions API** to get the route.
    2.  Parse the response from Google Maps to create a list of all intersections.
    3.  Call a **weather API** to get the forecast.
    4.  Loop through your list of intersections and call our **ML Model API** for each one.
    5.  Perform the final probability calculation based on all the individual results.
    6.  Format the final data into a clean JSON object and send it back to the frontend.

---

## 5. What You'll Learn 🧠

This project is a perfect hands-on experience for growing your skills. You will gain experience in:

* **Full-Stack Development:** Connecting a frontend application to a backend server.
* **API Integration:** Working with real-world, popular APIs.
* **Asynchronous Programming:** Managing multiple API calls that depend on each other.
* **Data Manipulation:** Parsing and transforming complex JSON data into a useful format.
* **Problem-Solving:** Devising a logical approach to identify "intersections" from raw route data.

---

## 6. Getting Started 🚀

1.  Your first task will be to get **API keys** for Google Maps and a free weather service.
2.  We suggest **starting with the frontend**. Build the user input form first.
3.  Next, set up the **basic backend server** and an empty API endpoint. Try to get the frontend and backend talking to each other with simple placeholder data.