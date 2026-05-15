import React, { Component } from 'react';
import { observer } from 'mobx-react';
import { cartStore } from '../stores/CartStore';
import { Link } from 'react-router-dom';

class Cart extends Component {
  render() {
    const { items, totalPrice, removeItem } = cartStore;

    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <Link to="/" style={styles.backLink}>← Back to Browse</Link>
          <h1 style={styles.title}>Your Shopping Cart</h1>
        </div>

        {items.length === 0 ? (
          <div style={styles.emptyState}>
            <p>Your cart is empty</p>
            <Link to="/" style={styles.shopBtn}>Start Shopping</Link>
          </div>
        ) : (
          <div style={styles.cartList}>
            {items.map((item, index) => (
              <div key={`${item.id}-${index}`} style={styles.cartItem}>
                <img src={item.images[0]} alt={item.title} style={styles.itemThumb} />
                <div style={styles.itemInfo}>
                  <h3 style={styles.itemTitle}>{item.title}</h3>
                  <p style={styles.itemPrice}>${item.price}</p>
                </div>
                <button 
                  onClick={() => removeItem(item.id)} 
                  style={styles.removeBtn}
                >
                  Remove
                </button>
              </div>
            ))}
            
            <div style={styles.summary}>
              <div style={styles.totalRow}>
                <span>Total Amount</span>
                <span style={styles.totalValue}>${totalPrice.toFixed(2)}</span>
              </div>
              <button style={styles.checkoutBtn}>Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    );
  }
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '2rem',
    maxWidth: '800px',
    margin: '0 auto',
    minHeight: '80vh',
  },
  header: {
    marginBottom: '3rem',
  },
  backLink: {
    color: '#3b82f6',
    textDecoration: 'none',
    fontWeight: 600,
    display: 'block',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '2rem',
    color: '#f8fafc',
    margin: 0,
  },
  emptyState: {
    textAlign: 'center',
    padding: '5rem 0',
    color: '#94a3b8',
  },
  shopBtn: {
    display: 'inline-block',
    marginTop: '1.5rem',
    padding: '0.75rem 2rem',
    backgroundColor: '#3b82f6',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '0.75rem',
    fontWeight: 700,
  },
  cartList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  cartItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    backgroundColor: '#1e293b',
    padding: '1rem',
    borderRadius: '1rem',
    border: '1px solid #334155',
  },
  itemThumb: {
    width: '80px',
    height: '80px',
    borderRadius: '0.5rem',
    objectFit: 'cover',
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    margin: '0 0 0.25rem 0',
    fontSize: '1.1rem',
    color: '#f1f5f9',
  },
  itemPrice: {
    margin: 0,
    color: '#3b82f6',
    fontWeight: 700,
  },
  removeBtn: {
    backgroundColor: 'transparent',
    color: '#ef4444',
    border: '1px solid #ef4444',
    padding: '0.4rem 0.8rem',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: 600,
  },
  summary: {
    marginTop: '2rem',
    padding: '2rem',
    backgroundColor: '#0f172a',
    borderRadius: '1rem',
    border: '1px solid #334155',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '1.25rem',
    fontWeight: 600,
    marginBottom: '2rem',
    color: '#f8fafc',
  },
  totalValue: {
    color: '#3b82f6',
    fontSize: '1.5rem',
  },
  checkoutBtn: {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '0.75rem',
    fontSize: '1.1rem',
    fontWeight: 700,
    cursor: 'pointer',
  }
};

export default observer(Cart);
