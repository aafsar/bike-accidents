# Cambridge Bikes Prediction Model
A machine learning system that predicts bicycle traffic and accident counts at intersections in Cambridge, MA using a two-stage neural network approach.

## 🎯 Project Overview
This project addresses the challenge of predicting both bicycle traffic volume and accident counts at Cambridge intersections. The system uses a novel two-stage approach to handle the sparse nature of accident data while providing meaningful predictions for traffic planning and safety assessment.

## Model Outputs
The system predicts 4 separate outputs:

Bike count (float) - Number of bicycles passing the intersection
Severe accidents count (float) - Number of severe accidents
Moderate accidents count (float) - Number of moderate accidents
Light accidents count (float) - Number of light accidents
## 📊 Input Data Sources
The model was trained on three unified datasets from Cambridge, MA:

1. Bicycle Crash Data
Source: Cambridge Police Department crash reports, data link
Records: 552 bicycle accidents (2002-2025)
Key Fields: Date/time, intersection location, weather conditions, injury severity
Accident Severity Mapping:
Light accidents (0.1): No apparent injury
Moderate accidents (0.5): Minor/suspected minor injury
Severe accidents (1.0): Fatal/serious/suspected serious injury
2. [City Bike Count Data]
Source: Cambridge citywide bicycle counts, data link
Records: 238,799 manual counts (2002-2019)
Collection: Weekdays (Tuesday-Thursday) in September, annual counts
Key Fields: Date/time, intersection, weather, temperature, bike count
Bias: Heavily weighted toward September data
3. Eco-Totem Automatic Counter
Source: Automatic in-ground loop detectors on Broadway, data link
Records: 306,854 15-minute interval counts (2019-2024)
Location: Broadway near Kendall Square
Key Fields: DateTime, total bike count
Advantage: Captures seasonal and day/night fluctuations

## 🏗️ Model Architecture
### Two-Stage Approach
Stage 1: Bike Count Model

Purpose: Predict bicycle traffic volume
Architecture: 128 → 64 → 32 neurons with ReLU activation
Dropout: 0.3 between layers
Output: Non-negative bike count (ReLU activation)
Loss: MSE, Optimizer: Adam
Stage 2: Accident Rate Models (3 separate models)

Purpose: Predict accident rates per bike for each severity level
Architecture: 64 → 32 → 16 neurons with ReLU activation
Dropout: 0.4 between layers (higher for sparse data)
Output: Accident rate per bike (Sigmoid activation, 0-1 range)
Final Prediction: bike_count × accident_rate = accident_count

## 📈 Model Performance

### Training Results
Total Training Records: 311,504 (filtered to 2020+ and top 10 intersections)
Training/Test Split: 80/20
Training Epochs: 100 (bike count), 200 (accident models)

### Performance Metrics
Bike Count Model:

MAE: ~2.7 bikes
MSE: Low (good fit)
R²: High (explains most variance in bike traffic)
Accident Rate Models:

Severe Accidents: MAE ~0.000007 (very small rates as expected)
Moderate Accidents: MAE ~0.011 (small but measurable rates)
Light Accidents: MAE ~0.005 (small but measurable rates)

## 🔧 Data Processing Pipeline

### Data Unification
Intersection Name Normalization: Standardized formats (e.g., "STREET1_AND_STREET2" → "STREET1 & STREET2")
Weather Standardization: Mapped to 5 categories (CLEAR, CLOUDY, RAIN, SNOW, UNKNOWN)
Time Feature Engineering: Created cyclical sine/cosine features for hour, day, month
Missing Data Handling: Filled Eco-Totem weather data from closest city count records

### Feature Engineering
Cyclical Encoding: Hour, day of week, and month as sine/cosine pairs
Time Intervals: 15-minute time slots (0-95)
Categorical Encoding: Label encoding for intersections and weather
Normalization: Standard scaling for temperature and features

### 🔬 Technical Details
Framework: TensorFlow/Keras
Language: Python 3.11
Dependencies: pandas, numpy, scikit-learn, tensorflow
Model Format: HDF5 (.h5) for Python, JSON/Binary for TensorFlow.js
Preprocessing: Label encoding, standard scaling, cyclical encoding
Note: This model is designed for research and planning purposes. Always consult with traffic engineering professionals for critical safety decisions.