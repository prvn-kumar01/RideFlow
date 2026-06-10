import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import RouteOptions from './pages/RouteOptions';
import RouteDetails from './pages/RouteDetails';
import BookingSummary from './pages/BookingSummary';
import MockPayment from './pages/MockPayment';
import JourneyPass from './pages/JourneyPass';
import LiveTracking from './pages/LiveTracking';

function App() {
  return (
    <div className="app-container">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/routes" element={<RouteOptions />} />
          <Route path="/routes/:id" element={<RouteDetails />} />
          <Route path="/booking/:routeId" element={<BookingSummary />} />
          <Route path="/payment/:bookingId" element={<MockPayment />} />
          <Route path="/pass/:bookingId" element={<JourneyPass />} />
          <Route path="/tracking/:bookingId" element={<LiveTracking />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
