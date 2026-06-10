from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uuid
import random
import routing_engine
from typing import List, Optional

app = FastAPI(title="RideFlow API", version="1.0.0")

# Enable CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class SearchRequest(BaseModel):
    source_id: str
    destination_id: str
    preference: str = "Balanced"

class BookingRequest(BaseModel):
    route_id: str

class PaymentRequest(BaseModel):
    booking_id: str

# Mock databases for stateful operations
bookings_db = {}
payments_db = {}

@app.post("/routes/search")
def search_routes_endpoint(request: SearchRequest):
    routes = routing_engine.search_routes(
        source_id=request.source_id,
        destination_id=request.destination_id,
        preference=request.preference
    )
    if not routes:
        raise HTTPException(status_code=404, detail="No routes found")
    return {"routes": routes}

@app.get("/routes/{route_id}")
def get_route_timeline(route_id: str):
    details = routing_engine.get_route_details(route_id)
    if not details:
        raise HTTPException(status_code=404, detail="Route not found")
    return details

@app.get("/routes/{route_id}/explanation")
def get_route_explanation_endpoint(route_id: str):
    explanation = routing_engine.get_route_explanation(route_id)
    if not explanation:
        raise HTTPException(status_code=404, detail="Route not found")
    return {"explanation": explanation}

@app.post("/bookings/create")
def create_booking(request: BookingRequest):
    details = routing_engine.get_route_details(request.route_id)
    if not details:
        raise HTTPException(status_code=404, detail="Route not found")
        
    booking_id = f"BKG-{uuid.uuid4().hex[:8].upper()}"
    
    # Generate mock ticket IDs for each leg
    tickets = []
    for leg in details["timeline"]:
        ticket_id = f"{leg['mode'].upper()}-RF-{random.randint(1000, 9999)}"
        tickets.append({"leg_id": leg['id'], "ticket_id": ticket_id, "mode": leg['mode']})
        
    booking_record = {
        "booking_id": booking_id,
        "route_id": request.route_id,
        "status": "Pending Payment",
        "tickets": tickets,
        "total_amount": details["route"]["total_fare"]
    }
    bookings_db[booking_id] = booking_record
    
    return booking_record

@app.post("/payments/pay")
def process_payment(request: PaymentRequest):
    booking_id = request.booking_id
    if booking_id not in bookings_db:
        raise HTTPException(status_code=404, detail="Booking not found")
        
    booking = bookings_db[booking_id]
    if booking["status"] == "Paid":
        raise HTTPException(status_code=400, detail="Already paid")
        
    # Simulate payment success
    booking["status"] = "Paid"
    journey_pass_id = f"PASS-{uuid.uuid4().hex[:8].upper()}"
    
    payment_record = {
        "booking_id": booking_id,
        "status": "Success",
        "journey_pass_id": journey_pass_id,
        "new_wallet_balance": random.randint(100, 1000) # Mock balance
    }
    payments_db[booking_id] = payment_record
    
    return payment_record

@app.get("/journey/{booking_id}/updates")
def get_live_updates(booking_id: str):
    # In a real app, this would use WebSockets or SSE.
    # For MVP, we'll return the mock list of updates based on time.
    updates = routing_engine.load_json('live_updates.json')
    return {"updates": updates}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
