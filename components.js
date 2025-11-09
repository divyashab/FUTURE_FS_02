import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

// Mock product data
            const mockProducts = [
                { id: 1, name: 'Classic T-Shirt', price: 25.0, category: 'Apparel', imageUrl: "C:\Users\Divyasha\OneDrive\Desktop\New folder\whiteshirt.webp" },
                { id: 2, name: 'Leather Wallet', price: 45.0, category: 'Accessories', imageUrl: "C:\Users\Divyasha\OneDrive\Desktop\New folder\wallet.avif" },
                { id: 3, name: 'Bluetooth Headphones', price: 150.0, category: 'Electronics', imageUrl: "C:\Users\Divyasha\OneDrive\Desktop\New folder\headphones.jpeg" },
                { id: 4, name: 'Coffee Mug', price: 15.0, category: 'Homeware', imageUrl:"C:\Users\Divyasha\OneDrive\Desktop\New folder\coffeemug.webp" },
                { id: 5, name: 'Running Shoes', price: 80.0, category: 'Apparel', imageUrl: "C:\Users\Divyasha\OneDrive\Desktop\New folder\41NpLNVVhnL._SR290,290_.jpg"},
            ];
function ProductList() {
  const [searchTerm, setSearchTerm] = useState('');
  const { addToCart } = useCart();

  // Filter products based on search term
  const filteredProducts = mockProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="product-list">
      <h2>Products</h2>
      <input
        type="text"
        placeholder="Search products..."
        className="search-bar"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>${product.price.toFixed(2)}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;