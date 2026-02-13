import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { WishlistProvider } from './context/WishlistContext';
import { TicketProvider } from './context/TicketContext';

// Layouts
import Navbar from './components/layout/Navbar';
import BottomNav from './components/layout/BottomNav';
import OrganizerLayout from './components/layout/OrganizerLayout';

// Public Pages
import Home from './pages/Home';
import Explore from './pages/Explore';
import EventDetails from './pages/EventDetails';
import Login from './pages/Login';
import MyTickets from './pages/MyTickets';
import SavedEvents from './pages/SavedEvents';
import Categories from './pages/Categories';
import Profile from './pages/Profile';

// Organizer Pages
import Dashboard from './pages/organizer/Dashboard';
import Events from './pages/organizer/Events';
import CreateEvent from './pages/organizer/CreateEvent';
import Scanner from './pages/organizer/Scanner';
import B2B from './pages/organizer/B2B';
import Settings from './pages/organizer/Settings';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route path="/" element={
          <>
            <Navbar />
            <Home />
            <BottomNav />
          </>
        } />
        <Route path="/events" element={
          <>
            <Navbar />
            <Explore />
            <BottomNav />
          </>
        } />
        <Route path="/explore" element={<Navigate to="/events" replace />} />
        <Route path="/categories" element={
          <>
            <Navbar />
            <Categories />
            <BottomNav />
          </>
        } />
        <Route path="/profile" element={
          <>
            <Navbar />
            <Profile />
            <BottomNav />
          </>
        } />
        <Route path="/event/:id" element={
          <>
            <Navbar />
            <EventDetails />
            <BottomNav />
          </>
        } />
        <Route path="/login" element={
          <>
            <Login />
          </>
        } />
        <Route path="/saved" element={
          <>
            <Navbar />
            <SavedEvents />
            <BottomNav />
          </>
        } />
        <Route path="/tickets" element={
          <>
            <Navbar />
            <MyTickets />
            <BottomNav />
          </>
        } />

        {/* Organizer Routes */}
        <Route path="/organizer" element={<OrganizerLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="events" element={<Events />} />
          <Route path="create" element={<CreateEvent />} />
          <Route path="scanner" element={<Scanner />} />
          <Route path="b2b" element={<B2B />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <WishlistProvider>
            <TicketProvider>
              <div className="bg-dark-950 min-h-screen text-cream-100 font-sans selection:bg-maroon-900 selection:text-gold-300">
                <AnimatedRoutes />
              </div>
            </TicketProvider>
          </WishlistProvider>
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
