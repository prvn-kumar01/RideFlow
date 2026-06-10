# RideFlow MVP

An intelligent multi-modal journey planner designed for Indian urban commuters.
RideFlow plans, compares, explains, and simulates the booking of combined journeys using Metro, Bus, Auto, Cab, and Walking.

## Architecture
- **Frontend:** React.js (Vite) with modern glassmorphism styling.
- **Backend:** Python FastAPI.
- **Database:** Structured JSON files acting as mock tables.

## Setup Instructions

### 1. Start the Backend
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd rideflow/backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the FastAPI server:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```
   The API will be available at `http://localhost:8000`.

### 2. Start the Frontend
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd rideflow/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The UI will be available at `http://localhost:5173`.

## Documentation
Check the `docs/` folder for detailed architectural documents and API contracts.
