import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <Router>
        <div style={styles.app}>
          <nav style={styles.nav}>
            <div style={styles.navContent}>
              <h1 style={styles.logo}>LuxeStore</h1>
              <div style={styles.navLinks}>
                <Link to="/" style={styles.navLink}>Home</Link>
                <Link to="/cart" style={styles.navLink}>Cart</Link>
              </div>
            </div>
          </nav>
          
          <main style={styles.main}>
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/product/:id/details" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#0f172a',
  },
  nav: {
    padding: '1.5rem 2rem',
    borderBottom: '1px solid #1e293b',
    position: 'sticky',
    top: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    backdropFilter: 'blur(8px)',
    zIndex: 100,
  },
  navContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 700,
    margin: 0,
    color: '#3b82f6',
    letterSpacing: '-0.025em',
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
  },
  navLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: 600,
    transition: 'color 0.2s',
  },
  main: {
    flex: 1,
  }
};

export default App;
