import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Page Components
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MyReports from './pages/MyReports';
import ReportForm from './pages/ReportForm';
import AdminPanel from './pages/AdminPanel';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      {/* Use a wrapper div for the sticky footer layout */}
      <div className="app-layout">
        <Navbar />
        {/* Main content will grow to fill space */}
        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Home />} />

            {/* Protected Routes */}
            <Route 
              path="/myreports" 
              element={<ProtectedRoute><MyReports /></ProtectedRoute>} 
            />
            <Route 
              path="/report" 
              element={<ProtectedRoute><ReportForm /></ProtectedRoute>} 
            />
            <Route 
              path="/admin" 
              element={<ProtectedRoute adminOnly={true}><AdminPanel /></ProtectedRoute>} 
            />

            {/* Catch-all 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;