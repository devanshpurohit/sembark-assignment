const BASE_URL = 'https://api.escuelajs.co/api/v1';

export const fetchProducts = async (categoryIds?: number[]) => {
  // If no filters, fetch all
  if (!categoryIds || categoryIds.length === 0) {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  }

  // If multiple filters, Platzi API doesn't support ?categoryId=1&categoryId=2
  // So we fetch them in parallel and combine
  const requests = categoryIds.map(id => 
    fetch(`${BASE_URL}/products/?categoryId=${id}`).then(res => res.json())
  );
  
  const results = await Promise.all(requests);
  // Flatten the array of arrays into a single product list
  return results.flat();
};

export const fetchCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories`);
  if (!response.ok) throw new Error('Failed to fetch categories');
  return response.json();
};

export const fetchProductById = async (id: string) => {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) throw new Error('Failed to fetch product details');
  return response.json();
};
