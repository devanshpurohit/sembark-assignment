import React, { Component } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../api/api';
import { Product, cartStore } from '../stores/CartStore';
import { observer } from 'mobx-react';

interface Props {
  productId: string;
  navigate: ReturnType<typeof useNavigate>;
}

interface State {
  product: Product | null;
  loading: boolean;
  error: string | null;
}

class ProductDetailContent extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      product: null,
      loading: true,
      error: null,
    };
  }

  async componentDidMount() {
    try {
      const product = await fetchProductById(this.props.productId);
      this.setState({ product, loading: false });
    } catch (err) {
      this.setState({ error: 'Failed to load product details', loading: false });
    }
  }

  handleAddToCart = () => {
    if (this.state.product) {
      cartStore.addItem(this.state.product);
      // Optional: Visual feedback
      alert('Added to cart!');
    }
  };

  render() {
    let { product, loading, error } = this.state;

    // Sanitize image URLs to avoid dead placeimg.com links
    if (product) {
      product = {
        ...product,
        images: product.images.map(img => 
          img.includes('placeimg.com') 
            ? 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'
            : img
        )
      };
    }

    if (loading) return <div style={styles.loader}>Loading product details...</div>;
    if (error || !product) return <div style={styles.error}>{error || 'Product not found'}</div>;

    return (
      <div style={styles.container}>
        <button onClick={() => this.props.navigate(-1)} style={styles.backBtn}>
          ← Back to Products
        </button>
        
        <div style={styles.detailsGrid}>
          <div style={styles.imageGallery}>
            <img 
              src={product.images[0]} 
              alt={product.title} 
              style={styles.mainImage} 
            />
          </div>
          
          <div style={styles.infoSection}>
            <h1 style={styles.title}>{product.title}</h1>
            <p style={styles.category}>{product.category.name}</p>
            <p style={styles.price}>${product.price}</p>
            <p style={styles.description}>{product.description}</p>
            
            <button onClick={this.handleAddToCart} style={styles.addBtn}>
              Add to My Cart
            </button>
          </div>
        </div>
      </div>
    );
  }
}

// Wrapper to bridge Hooks and Class Component
const ObservedProductDetailContent = observer(ProductDetailContent);

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  return <ObservedProductDetailContent productId={id!} navigate={navigate} />;
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '2rem',
    maxWidth: '1000px',
    margin: '0 auto',
    minHeight: '80vh',
  },
  backBtn: {
    background: 'none',
    border: 'none',
    color: '#3b82f6',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 600,
    marginBottom: '2rem',
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '3rem',
  },
  imageGallery: {
    borderRadius: '1.5rem',
    overflow: 'hidden',
    border: '1px solid #334155',
  },
  mainImage: {
    width: '100%',
    height: 'auto',
    display: 'block',
  },
  infoSection: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  title: {
    fontSize: '2.5rem',
    margin: '0 0 0.5rem 0',
    color: '#f8fafc',
  },
  category: {
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.1rem',
    fontSize: '0.9rem',
    marginBottom: '1.5rem',
  },
  price: {
    fontSize: '2rem',
    fontWeight: 700,
    color: '#3b82f6',
    marginBottom: '2rem',
  },
  description: {
    lineHeight: 1.6,
    color: '#cbd5e1',
    marginBottom: '3rem',
  },
  addBtn: {
    backgroundColor: '#3b82f6',
    color: '#fff',
    border: 'none',
    padding: '1rem 2rem',
    borderRadius: '0.75rem',
    fontSize: '1.1rem',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  loader: {
    textAlign: 'center',
    padding: '10rem',
    color: '#94a3b8',
  },
  error: {
    textAlign: 'center',
    padding: '10rem',
    color: '#ef4444',
  }
};

export default ProductDetail;
