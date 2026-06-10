# MVP vs Future Scope

To ensure rapid delivery, RideFlow utilizes simulated systems for complex external integrations.

### Simulated in MVP
1. **Routing Graph:** Routes are pre-calculated and stored in `routes.json`. In production, this would use `networkx` or a dedicated routing engine (like OSRM/Valhalla) on a live GTFS dataset.
2. **Ticketing APIs:** We generate mock Ticket IDs (e.g., `BUS-RF-3021`). In production, this would integrate with Namma Metro QR APIs and BMTC ticketing systems.
3. **Payments:** Payment succeeds instantly with a mock wallet update. Future versions will integrate NCMC (National Common Mobility Card) gateways or UPI intents.
4. **Live Tracking:** Uses a static array of timed messages. Future scope involves WebSockets processing live GPS telemetry from transit vehicles.

### Real Features in MVP
1. **Dynamic Ranking Formula:** The backend actively recalculates route scores based on the selected preference (Fastest, Cheapest, Eco-friendly) using weighted math.
2. **Rule-Based Explanation Engine:** Explanations are dynamically generated based on the actual metrics of the selected route, rather than hardcoded strings.
3. **Full-Stack State Management:** The React frontend maintains proper session state from Search -> Booking -> Payment -> Tracking using React Router.
