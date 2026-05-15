import { makeAutoObservable } from "mobx";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: {
    id: number;
    name: string;
    image: string;
  };
}

class CartStore {
  items: Product[] = [];

  constructor() {
    makeAutoObservable(this);
    this.loadFromLocalStorage();
  }

  addItem = (product: Product) => {
    this.items.push(product);
    this.saveToLocalStorage();
  };

  removeItem = (productId: number) => {
    const index = this.items.findIndex(item => item.id === productId);
    if (index !== -1) {
      this.items.splice(index, 1);
      this.saveToLocalStorage();
    }
  };

  get totalItems() {
    return this.items.length;
  }

  get totalPrice() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  private saveToLocalStorage() {
    localStorage.setItem("cart_items", JSON.stringify(this.items));
  }

  private loadFromLocalStorage() {
    const stored = localStorage.getItem("cart_items");
    if (stored) {
      try {
        this.items = JSON.parse(stored);
      } catch (e) {
        console.error("Failed to load cart from storage", e);
      }
    }
  }
}

export const cartStore = new CartStore();
export default CartStore;
