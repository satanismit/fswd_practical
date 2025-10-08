import { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Limit to 12 products for better performance
        const response = await fetch('https://api.escuelajs.co/api/v1/products?offset=0&limit=12');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        // Filter out products without valid images
        const validProducts = data.filter(product => 
          product.images && 
          product.images.length > 0 && 
          !product.images[0].includes('placeimg.com') // Filter out placeholder images
        ).slice(0, 8); // Limit to 8 products
        
        setProducts(validProducts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return (
    <div style={{ 
      textAlign: 'center', 
      marginTop: '50px',
      fontSize: '1.2em',
      color: '#666'
    }}>
      Loading products...
    </div>
  );
  
  if (error) return (
    <div style={{ 
      textAlign: 'center', 
      marginTop: '50px', 
      color: 'red',
      padding: '20px',
      backgroundColor: '#ffebee',
      maxWidth: '600px',
      margin: '50px auto',
      borderRadius: '8px'
    }}>
      <h3>Error Loading Products</h3>
      <p>{error}</p>
      <p>Please try again later or check your internet connection.</p>
    </div>
  );

  return (
    <div style={{ 
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      padding: '20px 0'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
      <h1 style={{ 
        textAlign: 'center', 
        marginBottom: '30px',
        color: '#333'
      }}>
        Our Products
      </h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        width: '100%',
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 20px',
        boxSizing: 'border-box'
      }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
    </div>
  )
}

export default App
