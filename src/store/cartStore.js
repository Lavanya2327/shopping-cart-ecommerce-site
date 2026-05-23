import { create } from 'zustand';

const useCartStore = create((set, get) => ({
  items: [],

  // Computed getters
  get totalItems() {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  get totalPrice() {
    return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  getTotalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getTotalPrice: () => {
    return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  // Add item to cart
  addItem: (product, size, color) => {
    set((state) => {
      const existingIndex = state.items.findIndex(
        (item) => item.id === product.id && item.size === size && item.color === color
      );

      if (existingIndex > -1) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + 1,
        };
        return { items: newItems };
      }

      return {
        items: [
          ...state.items,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size,
            color,
            quantity: 1,
          },
        ],
      };
    });
  },

  // Remove item from cart
  removeItem: (id, size, color) => {
    set((state) => ({
      items: state.items.filter(
        (item) => !(item.id === id && item.size === size && item.color === color)
      ),
    }));
  },

  // Update item quantity
  updateQuantity: (id, size, color, quantity) => {
    if (quantity < 1) return;
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id && item.size === size && item.color === color
          ? { ...item, quantity }
          : item
      ),
    }));
  },

  // Clear cart
  clearCart: () => set({ items: [] }),
}));

export default useCartStore;
