function ProductCard({ product }) {
  // Use the first image from the images array
  const imageUrl = product.images && product.images[0] ? product.images[0] : 'https://via.placeholder.com/200';
  
  return (
    <div style={{ 
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: 'white',
      transition: 'transform 0.2s, box-shadow 0.2s',
      ':hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }
    }}>
      <div style={{ 
        width: '100%',
        height: '200px',
        backgroundColor: '#f8f9fa',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px'
      }}>
        <img 
          src={imageUrl} 
          alt={product.title} 
          style={{ 
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain'
          }} 
        />
      </div>
      <div style={{ padding: '15px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ 
          margin: '0 0 10px 0', 
          fontSize: '1rem',
          fontWeight: '600',
          color: '#333',
          minHeight: '40px',
          display: 'flex',
          alignItems: 'center'
        }}>
        {product.title || 'No Title'}
        </h3>
        <p style={{ 
          margin: '0 0 10px 0', 
          fontWeight: 'bold',
          color: '#2e7d32',
          fontSize: '1.2rem'
        }}>
        ${product.price || 'N/A'}
        </p>
        <p style={{ 
          color: '#666',
          fontSize: '0.85em',
          margin: '0 0 15px 0',
          lineHeight: '1.4',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          flexGrow: 1
        }}>
        {product.description || 'No description available'}
        </p>
      </div>
      <button 
        style={{
          padding: '10px',
          backgroundColor: '#2e7d32',
          color: 'white',
          border: 'none',
          borderTop: '1px solid #e0e0e0',
          cursor: 'pointer',
          width: '100%',
          fontWeight: '500',
          transition: 'background-color 0.2s',
          ':hover': {
            backgroundColor: '#1b5e20'
          }
        }}
      >
        View Details
      </button>
    </div>
  );
}

export default ProductCard;
