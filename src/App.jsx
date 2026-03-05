import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import your components
import Login from './components/Login/Login';
import Dashboard from './components/Dashboard/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. The default page (Login) */}
        <Route path="/" element={<Login />} />

        {/* 2. The Dashboard page */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* 3. Catch-all: Redirect any unknown URL back to Login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;