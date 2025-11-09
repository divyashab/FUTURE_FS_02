import React, { useState } from 'react';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import Checkout from './components/Checkout';
import { CartProvider, useCart } from './context/CartContext';
import './App.css'; // We will add styles here

// Header component to show cart count and navigation
function Header({ setPage }) {
  const { itemCount } = useCart();
  return (
    <header className="app-header">
      <h1>Mini E-Store</h1>
      <nav>
        <button onClick={() => setPage('products')}>Products</button>
        <button onClick={() => setPage('cart')}>
          Cart ({itemCount})
        </button>
      </nav>
    </header>
  );
}

// Main App content
function AppContent() {
  const [page, setPage] = useState('products'); // 'products', 'cart', 'checkout'
  const { cartItems } = useCart();

  const- renderPage = () => {
    if (page === 'products') {
      return <ProductList />;
    }
    if (page === 'cart') {
      return (
        <>
          <ShoppingCart />
          {cartItems.length > 0 && (
            <button
              className="checkout-btn"
              onClick={() => setPage('checkout')}
            >
              Proceed to Checkout
            </button>
          )}
        </>
      );
    }
    if (page === 'checkout') {
      return <Checkout />;
    }
  };

  return (
    <div className="app-container">
      <Header setPage={setPage} />
      <main>{renderPage()}</main>
    </div>
  );
}

// Wrap AppContent with the provider
export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}