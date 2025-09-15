import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import EventsList from './pages/EventsList';
import EventDetails from './pages/EventDetails';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';

function App() {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  });

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow p-4 flex justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="font-bold">EventSystem</Link>
            <Link to="/">Events</Link>
            {user && <Link to="/dashboard">My Registrations</Link>}
            {user?.role === 'organizer' && <Link to="/admin">Admin</Link>}
          </div>
          <div>
            {user ? (
              <div className="flex items-center gap-4">
                <span>{user.name} ({user.role})</span>
                <button onClick={logout} className="text-sm bg-red-500 text-white px-3 py-1 rounded">Logout</button>
              </div>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" className="px-3 py-1 border rounded">Login</Link>
                <Link to="/register" className="px-3 py-1 border rounded">Register</Link>
              </div>
            )}
          </div>
        </nav>

        <main className="max-w-4xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<EventsList />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/login" element={<Login onLogin={setUser} />} />
            <Route path="/register" element={<Register onRegister={setUser} />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={ user?.role ? <AdminPanel /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
