# Data Model

The MVP uses structured JSON files as a mock database and graph representation.

### `locations.json`
Defines the primary source and destination hubs (e.g., Central Station, Tech Park).

### `stops.json`
Defines the exact geographic points of transit (e.g., Metro platform, Bus stand, Auto stand). Many stops can belong to one location.

### `transport_legs.json`
Acts as the edges in our routing graph. Defines a single mode of transport moving from Stop A to Stop B, including:
- Duration and Fare
- Distance and Walking Distance
- Pre-calculated Scores: Reliability, Carbon Footprint, and Safety.

### `routes.json`
Pre-calculated combinations of `transport_legs`. For the MVP, instead of running a live NetworkX Dijkstra/A* traversal per request, we store logical combinations here and dynamically rank them in the backend based on user preferences.

### `last_mile_options.json`
Provides mock dynamic data for autos and cabs available at specific stops, including ETA and dynamic pricing.

### `live_updates.json`
An array of status messages with a `time_offset_secs` integer. The frontend uses this offset to simulate real-time socket events pushing updates to the UI as the user "travels".
