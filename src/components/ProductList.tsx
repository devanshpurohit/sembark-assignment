import React, { Component } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchProducts, fetchCategories } from '../api/api';
import { Product } from '../stores/CartStore';

type SetSearchParams = ReturnType<typeof useSearchParams>[1];

interface ProductListProps {
  searchParams: URLSearchParams;
  setSearchParams: SetSearchParams;
}

interface State {
  products: Product[];
  categories: any[];
  selectedCategories: number[];
  loading: boolean;
  error: string | null;
}

class ProductListContent extends Component<ProductListProps, State> {
  constructor(props: ProductListProps) {
    super(props);
    const categoryIds = props.searchParams.getAll('category').map(Number);
    this.state = {
      products: [],
      categories: [],
      selectedCategories: categoryIds,
      loading: true,
      error: null,
    };
  }

  async componentDidMount() {
    try {
      const categories = await fetchCategories();
      this.setState({ categories });
      await this.loadProducts();
    } catch (err) {
      this.setState({ error: 'Failed to load data', loading: false });
    }
  }

  loadProducts = async () => {
    this.setState({ loading: true });
    try {
      const products = await fetchProducts(this.state.selectedCategories);
      this.setState({ products, loading: false });
    } catch (err) {
      this.setState({ error: 'Failed to load products', loading: false });
    }
  };

  toggleCategory = (categoryId: number) => {
    this.setState(prevState => {
      const selected = prevState.selectedCategories.includes(categoryId)
        ? prevState.selectedCategories.filter(id => id !== categoryId)
        : [...prevState.selectedCategories, categoryId];
      
      // Update URL params
      const newParams = new URLSearchParams();
      selected.forEach(id => newParams.append('category', id.toString()));
      this.props.setSearchParams(newParams);
      
      return { selectedCategories: selected };
    }, () => {
      this.loadProducts();
    });
  };

  render() {
    const { products, categories, selectedCategories, loading, error } = this.state;

    // Sanitize image URLs to avoid dead placeimg.com links
    const sanitizedProducts = products.map(p => ({
      ...p,
      images: p.images.map(img => 
        img.includes('placeimg.com') 
          ? 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'
          : img
      )
    }));

    return (
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>Explore Premium Collection</h1>
          <div style={styles.filterBar}>
            {categories.slice(0, 5).map(cat => (
              <button
                key={cat.id}
                onClick={() => this.toggleCategory(cat.id)}
                style={{
                  ...styles.filterBtn,
                  backgroundColor: selectedCategories.includes(cat.id) ? '#3b82f6' : '#1e293b',
                  color: selectedCategories.includes(cat.id) ? '#fff' : '#94a3b8',
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </header>

        {loading ? (
          <div style={styles.loader}>Loading products...</div>
        ) : error ? (
          <div style={styles.error}>{error}</div>
        ) : (
          <div style={styles.grid}>
            {sanitizedProducts.map(product => (
              <Link 
                to={`/product/${product.id}/details`} 
                key={product.id} 
                style={styles.card}
              >
                <div style={styles.imageContainer}>
                  <img 
                    src={product.images[0]} 
                    alt={product.title} 
                    style={styles.image} 
                  />
                </div>
                <div style={styles.cardContent}>
                  <h3 style={styles.productTitle}>{product.title}</h3>
                  <p style={styles.price}>${product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }
}

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  return <ProductListContent searchParams={searchParams} setSearchParams={setSearchParams} />;
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    minHeight: '80vh',
  },
  header: {
    marginBottom: '2.5rem',
    textAlign: 'center',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 700,
    background: 'linear-gradient(90deg, #60a5fa, #c084fc)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '1.5rem',
  },
  filterBar: {
    display: 'flex',
    gap: '0.75rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  filterBtn: {
    padding: '0.5rem 1.25rem',
    borderRadius: '9999px',
    border: '1px solid #334155',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: 600,
    transition: 'all 0.2s ease',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '2rem',
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: '1rem',
    overflow: 'hidden',
    textDecoration: 'none',
    color: 'inherit',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    border: '1px solid #334155',
  },
  imageContainer: {
    width: '100%',
    height: '200px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  cardContent: {
    padding: '1.25rem',
  },
  productTitle: {
    fontSize: '1.1rem',
    fontWeight: 600,
    margin: '0 0 0.5rem 0',
    color: '#f1f5f9',
  },
  price: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#3b82f6',
    margin: 0,
  },
  loader: {
    textAlign: 'center',
    padding: '4rem',
    fontSize: '1.2rem',
    color: '#94a3b8',
  },
  error: {
    textAlign: 'center',
    padding: '4rem',
    color: '#ef4444',
  }
};

export default ProductList;
