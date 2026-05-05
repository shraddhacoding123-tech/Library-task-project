import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import BookList from './components/Books/BookList';
import Navbar from './components/Layout/Navbar';
import PrivateRoute from './components/Layout/PrivateRoute';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/books"
            element={
              <PrivateRoute>
                <div className="min-h-screen bg-gray-100">
                  <Navbar />
                  <BookList />
                </div>
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/books" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;