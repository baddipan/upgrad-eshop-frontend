
// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/Navbar';
import Home from './components/home/Home';
// placeholder components we'll create later
const Login = () => <div>Login (to be implemented)</div>;
const Signup = () => <div>Signup (to be implemented)</div>;
const Products = () => <div>Products (to be implemented)</div>;

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </>
  );
}

export default App;
