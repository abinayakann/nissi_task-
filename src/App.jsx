import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth';
import Home from './pages/Home';
import DisplayData from './pages/DisplayData.jsx';
import InputData from './pages/InputData.jsx';
import UserDetail from './pages/UserDetails.jsx';

const App = () => {
  const isAuthenticated = localStorage.getItem('isAuthenticated');

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route
          path="/home"
          element={isAuthenticated ? <Home /> : <Navigate to="/" />}
        />
        <Route
          path="/display"
          element={isAuthenticated ? <DisplayData /> : <Navigate to="/" />}
        />
        <Route
          path="/input"
          element={isAuthenticated ? <InputData /> : <Navigate to="/" />}
        />
        <Route
          path="/user/:id"
          element={isAuthenticated ? <UserDetail /> : <Navigate to="/" />}
        />
        <Route path="/user/:id" element={<UserDetail/>}
        />
      </Routes>
    </Router>
  );
};

export default App;