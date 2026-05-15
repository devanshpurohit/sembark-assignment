import React, { Component } from 'react';
import { observer } from 'mobx-react';
import { cartStore } from '../stores/CartStore';
import { Link } from 'react-router-dom';

class Footer extends Component {
  render() {
    const { totalItems, totalPrice } = cartStore;

    if (totalItems === 0) return null;

    return (
      <footer style={styles.footer}>
        <div style={styles.content}>
          <div style={styles.info}>
            <span style={styles.count}>{totalItems} {totalItems === 1 ? 'Item' : 'Items'}</span>
            <span style={styles.divider}>|</span>
            <span style={styles.total}>Total: ${totalPrice.toFixed(2)}</span>
          </div>
          <Link to="/cart" style={styles.viewCartBtn}>
            View Cart
          </Link>
        </div>
      </footer>
    );
  }
}

const styles: { [key: string]: React.CSSProperties } = {
  footer: {
    position: 'fixed',
    bottom: '2rem',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '90%',
    maxWidth: '600px',
    backgroundColor: 'rgba(30, 41, 59, 0.9)',
    backdropFilter: 'blur(12px)',
    borderRadius: '1.25rem',
    padding: '1rem 1.5rem',
    border: '1px solid #334155',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
    zIndex: 1000,
  },
  content: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#f8fafc',
  },
  divider: {
    color: '#475569',
  },
  count: {
    color: '#94a3b8',
  },
  total: {
    color: '#60a5fa',
  },
  viewCartBtn: {
    backgroundColor: '#3b82f6',
    color: '#fff',
    textDecoration: 'none',
    padding: '0.6rem 1.25rem',
    borderRadius: '0.75rem',
    fontSize: '0.9rem',
    fontWeight: 700,
    transition: 'all 0.2s',
  }
};

export default observer(Footer);
