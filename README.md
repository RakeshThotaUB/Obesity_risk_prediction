# Obesity Risk Prediction System

A ML application to predict obesity risk levels using a **Flask API** backend and **React** frontend.

## Project Structure

```
├── api/                    # Flask API backend
├── web-ui/                 # React frontend
├── ml-prediction-model/    # Jupyter notebook with ML model
└── docs/                   # Project documentation
```

### Prerequisites
- Python 3.7+
- Node.js and npm
- Git

### Step 1: Run the Flask API Backend

```bash
cd api
pip install -r requirements.txt
python app.py
```

The API will start at **http://localhost:5000**

### Step 2: Run the React Frontend (New Terminal)

```bash
cd web-ui
npm install
npm start
```

The app will open at **http://localhost:3000**

## Features

- Predict obesity risk based on user inputs
- Interactive React UI with Material-UI components
- Real-time predictions using RandomForest ML model
- Data analytics and visualization

## Technology Stack

**Backend:**
- Flask (Python web framework)
- scikit-learn (Machine Learning)
- NumPy, Pandas (Data processing)

**Frontend:**
- React.js
- Material-UI (UI components)
- MUI Charts (Data visualization)

## Model Information

The ML model is trained using RandomForestClassifier (tested with various supervised learning algorithms) to predict obesity levels based on factors like:
- Age, Height, Weight, BMI
- Family history
- Eating habits
- Physical activity
- Lifestyle factors

## API Endpoint

**POST** `/predict`
- Accepts JSON data with user inputs
- Returns obesity risk prediction


