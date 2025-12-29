import './App.css';
import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router';
import DynamicPage from './DynamicPage';
import Login from './pages/login/Login';
import Signup from './pages/signup/Signup';
import ProductListing from './pages/dashboard/ProductListing';
import ProductDetails from './pages/dashboard/ProductDetails';
import Cart from './pages/cart/Cart';
import ProductFilter from './pages/productFilter/ProductFilter';

function App() {

  return (
    <div>
      <Routes>
        {/* <Route path="/:pageKey" element={<DynamicPage />} /> */}
        <Route path="/" element={<ProductListing />} />
        <Route path="/login-now" element={<Login />} />
        <Route path="/signup-email" element={<Signup />} />
        <Route path="/product-details" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/filter" element={<ProductFilter />} />
      </Routes>
    </div>
  );
}

export default App;