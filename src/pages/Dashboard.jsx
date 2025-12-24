import React, { useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import useProductStore from '../hooks/useProducts';

const Dashboard = () => {
  const products = useProductStore((state) => state.products);
  const loading = useProductStore((state) => state.loading);
  const error = useProductStore((state) => state.error);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const reloadAllData = useProductStore((state) => state.reloadAllData);
  const [reloading, setReloading] = React.useState(false);
  const [reloadSuccess, setReloadSuccess] = React.useState(false);
  
  const handleRefresh = async () => {
    setReloading(true);
    setReloadSuccess(false);
    const success = await reloadAllData();
    setReloading(false);
    if (success) {
      setReloadSuccess(true);
      setTimeout(() => setReloadSuccess(false), 3000);
    }
  };
  
  useEffect(() => {
    // Fetch products on component mount only
    console.log('🏠 Dashboard mounted, fetching products...');
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array - only run once on mount
  
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f5f7fa',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <header style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
            <h1 style={{
              fontSize: '36px',
              fontWeight: '700',
              color: '#1a1a1a',
              margin: 0
            }}>
              RAM Price Tracker
            </h1>
            <button
              onClick={handleRefresh}
              disabled={loading || reloading}
              style={{
                padding: '12px 24px',
                fontSize: '16px',
                fontWeight: '600',
                color: 'white',
                backgroundColor: reloading ? '#6c757d' : '#2563eb',
                border: 'none',
                borderRadius: '8px',
                cursor: loading || reloading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s',
                opacity: loading || reloading ? 0.7 : 1
              }}
              onMouseOver={(e) => {
                if (!loading && !reloading) {
                  e.currentTarget.style.backgroundColor = '#1d4ed8';
                }
              }}
              onMouseOut={(e) => {
                if (!loading && !reloading) {
                  e.currentTarget.style.backgroundColor = '#2563eb';
                }
              }}
            >
              <span style={{
                display: 'inline-block',
                animation: reloading ? 'spin 1s linear infinite' : 'none'
              }}>🔄</span>
              {reloading ? 'Refreshing...' : 'Refresh Data'}
            </button>
          </div>
          {reloadSuccess && (
            <div style={{
              padding: '12px 16px',
              backgroundColor: '#d1fae5',
              color: '#065f46',
              borderRadius: '8px',
              marginBottom: '12px',
              border: '1px solid #a7f3d0',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              ✅ Data refreshed successfully!
            </div>
          )}
          <p style={{
            fontSize: '16px',
            color: '#6c757d',
            margin: 0
          }}>
            Track your RAM prices across Amazon, Store974, and Geekay
          </p>
        </header>
        
        {loading && (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              display: 'inline-block',
              width: '40px',
              height: '40px',
              border: '4px solid #f3f3f3',
              borderTop: '4px solid #2563eb',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              marginBottom: '16px'
            }}></div>
            <p style={{ fontSize: '18px', color: '#6c757d' }}>
              Loading products from n8n backend...
            </p>
          </div>
        )}
        
        {error && (
          <div style={{
            padding: '20px',
            backgroundColor: '#f8d7da',
            color: '#721c24',
            borderRadius: '8px',
            marginBottom: '20px',
            border: '1px solid #f5c6cb'
          }}>
            <strong>Error:</strong> {error}
          </div>
        )}
        
        {!loading && !error && products.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '24px'
          }}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
        {!loading && !error && products.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
          }}>
            <p style={{ fontSize: '18px', color: '#6c757d' }}>
              No products found. The n8n backend may be empty or unavailable.
            </p>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
