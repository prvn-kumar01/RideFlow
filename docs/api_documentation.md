# API Documentation

The RideFlow backend exposes the following RESTful endpoints built with FastAPI.

### 1. `POST /routes/search`
**Description:** Searches and ranks available routes between two locations based on user preference.
**Request Body:**
```json
{
  "source_id": "loc1",
  "destination_id": "loc2",
  "preference": "Balanced"
}
```
**Response:** Returns a list of ranked route objects.

### 2. `GET /routes/{routeId}`
**Description:** Returns detailed, step-by-step timeline details for a specific route.
**Response:** `{"route": {...}, "timeline": [...]}`

### 3. `GET /routes/{routeId}/explanation`
**Description:** Returns a rule-based text explanation of why the route was recommended based on its metrics.
**Response:** `{"explanation": "This is one of the fastest options available. Environmentally friendly route..."}`

### 4. `POST /bookings/create`
**Description:** Initiates a booking for a given route, generating mock ticket IDs for each leg.
**Request Body:** `{"route_id": "route_1"}`
**Response:** Returns booking ID, ticket array, and total amount with "Pending Payment" status.

### 5. `POST /payments/pay`
**Description:** Simulates the payment process and generates a final Journey Pass.
**Request Body:** `{"booking_id": "BKG-1234ABCD"}`
**Response:** `{"status": "Success", "journey_pass_id": "PASS-...", "new_wallet_balance": 850}`

### 6. `GET /journey/{bookingId}/updates`
**Description:** Retrieves simulated, sequential live tracking updates for the journey.
**Response:** `{"updates": [{"time_offset_secs": 0, "message": "..."}, ...]}`
