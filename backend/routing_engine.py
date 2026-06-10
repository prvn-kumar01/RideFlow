import json
import os

# Load mock data
DATA_DIR = os.path.join(os.path.dirname(__file__), 'data')

def load_json(filename):
    with open(os.path.join(DATA_DIR, filename), 'r') as f:
        return json.load(f)

ROUTES = load_json('routes.json')
LEGS = load_json('transport_legs.json')

def calculate_route_score(route, preference):
    # Base normalization (Mock implementation for MVP)
    # Lower score is better
    time_weight = 1.0
    fare_weight = 1.0
    transfer_weight = 1.0
    walking_weight = 1.0
    
    if preference == 'Fastest':
        time_weight = 5.0
        fare_weight = 0.2
    elif preference == 'Cheapest':
        fare_weight = 5.0
        time_weight = 0.2
    elif preference == 'Least walking':
        walking_weight = 5.0
    elif preference == 'Fewest transfers':
        transfer_weight = 5.0
    elif preference == 'Eco-friendly':
        pass # Handle carbon separately

    normalized_time = route['total_duration'] / 60.0
    normalized_fare = route['total_fare'] / 100.0
    normalized_transfers = route['transfers']
    normalized_walking = route['total_walking']
    
    reliability_penalty = (10 - route['reliability']) * 0.5
    carbon_penalty = route['carbon_footprint'] * (2.0 if preference == 'Eco-friendly' else 0.5)
    safety_penalty = (10 - route['safety']) * 0.5

    score = (
        (time_weight * normalized_time) + 
        (fare_weight * normalized_fare) + 
        (transfer_weight * normalized_transfers) + 
        (walking_weight * normalized_walking) + 
        reliability_penalty + 
        carbon_penalty + 
        safety_penalty
    )
    return score

def search_routes(source_id: str, destination_id: str, preference: str):
    # MVP approach: Search pre-calculated routes matching src/dest
    matching_routes = [r for r in ROUTES if r['source_id'] == source_id and r['destination_id'] == destination_id]
    
    # Calculate score for each
    for route in matching_routes:
        route['score'] = calculate_route_score(route, preference)
        
    # Sort by score ascending
    matching_routes.sort(key=lambda x: x['score'])
    
    # Mark the best one as recommended
    if matching_routes:
        matching_routes[0]['recommended'] = True
        
    return matching_routes

def get_route_details(route_id: str):
    route = next((r for r in ROUTES if r['id'] == route_id), None)
    if not route:
        return None
    
    # Enrich with leg details
    enriched_legs = []
    for leg_id in route['legs']:
        leg = next((l for l in LEGS if l['id'] == leg_id), None)
        if leg:
            enriched_legs.append(leg)
            
    return {
        "route": route,
        "timeline": enriched_legs
    }

def get_route_explanation(route_id: str):
    route = next((r for r in ROUTES if r['id'] == route_id), None)
    if not route:
        return None
        
    explanations = []
    if route['total_duration'] < 60:
        explanations.append("This is one of the fastest options available.")
    if route['total_fare'] < 100:
        explanations.append("Highly economical choice.")
    if route['transfers'] == 0:
        explanations.append("Direct journey with zero transfers.")
    if route['carbon_footprint'] < 2.0:
        explanations.append("Environmentally friendly route with low carbon emissions.")
    if route['safety'] >= 8.0:
        explanations.append("High safety score based on historical data.")
        
    return " ".join(explanations)
