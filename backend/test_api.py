from fastapi.testclient import TestClient
from main import app, bookings_db, payments_db
import routing_engine

client = TestClient(app)

def test_search_routes():
    # Test Balanced preference
    response = client.post("/routes/search", json={
        "source_id": "loc1",
        "destination_id": "loc2",
        "preference": "Balanced"
    })
    assert response.status_code == 200
    data = response.json()
    assert "routes" in data
    assert len(data["routes"]) > 0
    # Ensure ranked correctly (first one should have recommended=True)
    assert data["routes"][0]["recommended"] is True

def test_search_routes_fastest():
    # Test Fastest preference (Route 4 - Direct Cab - is 50 mins, shortest)
    response = client.post("/routes/search", json={
        "source_id": "loc1",
        "destination_id": "loc2",
        "preference": "Fastest"
    })
    assert response.status_code == 200
    routes = response.json()["routes"]
    assert routes[0]["id"] == "route_4" # Direct cab is fastest

def test_search_routes_cheapest():
    # Test Cheapest preference (Route 1 - Metro+Bus+Walk is 55 Rs, Route 3 is 65 Rs)
    response = client.post("/routes/search", json={
        "source_id": "loc1",
        "destination_id": "loc2",
        "preference": "Cheapest"
    })
    assert response.status_code == 200
    routes = response.json()["routes"]
    assert routes[0]["id"] == "route_1" # Metro + Bus + Walk is cheapest

def test_get_route_timeline():
    # Fetch route 1
    response = client.get("/routes/route_1")
    assert response.status_code == 200
    data = response.json()
    assert "route" in data
    assert "timeline" in data
    assert len(data["timeline"]) == 3 # Metro, Bus, Walk

def test_get_route_explanation():
    response = client.get("/routes/route_4/explanation")
    assert response.status_code == 200
    data = response.json()
    assert "fastest options" in data["explanation"].lower()

def test_booking_and_payment_flow():
    # 1. Create Booking
    book_response = client.post("/bookings/create", json={"route_id": "route_1"})
    assert book_response.status_code == 200
    book_data = book_response.json()
    assert book_data["status"] == "Pending Payment"
    booking_id = book_data["booking_id"]
    assert len(book_data["tickets"]) == 3 # 3 legs

    # 2. Process Payment
    pay_response = client.post("/payments/pay", json={"booking_id": booking_id})
    assert pay_response.status_code == 200
    pay_data = pay_response.json()
    assert pay_data["status"] == "Success"
    assert "journey_pass_id" in pay_data

    # 3. Check Live Updates
    updates_response = client.get(f"/journey/{booking_id}/updates")
    assert updates_response.status_code == 200
    updates_data = updates_response.json()
    assert len(updates_data["updates"]) > 0

if __name__ == "__main__":
    print("Running tests...")
    test_search_routes()
    test_search_routes_fastest()
    test_search_routes_cheapest()
    test_get_route_timeline()
    test_get_route_explanation()
    test_booking_and_payment_flow()
    print("All tests passed successfully!")
