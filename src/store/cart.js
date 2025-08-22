import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product, qty = 1, selectedSize = null) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (item) => 
              item.productId === product.id && 
              item.selectedSize === selectedSize
          );
          
          if (existingItemIndex >= 0) {
            const updatedItems = [...state.items];
            updatedItems[existingItemIndex].qty += qty;
            return { items: updatedItems };
          } else {
            const newItem = {
              id: `${product.id}-${selectedSize || 'default'}-${Date.now()}`,
              productId: product.id,
              title: product.title,
              price: product.price,
              salePrice: product.salePrice,
              image: product.images[0],
              qty,
              selectedSize,
            };
            return { items: [...state.items, newItem] };
          }
        });
      },
      
      removeItem: (itemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== itemId),
        }));
      },
      
      updateQty: (itemId, qty) => {
        if (qty <= 0) {
          get().removeItem(itemId);
          return;
        }
        
        set((state) => ({
          items: state.items.map((item) =>
            item.id === itemId ? { ...item, qty } : item
          ),
        }));
      },
      
      clear: () => {
        set({ items: [] });
      },
      
      get subtotal() {
        return get().items.reduce((total, item) => {
          const price = item.salePrice || item.price;
          return total + (price * item.qty);
        }, 0);
      },
      
      get itemCount() {
        return get().items.reduce((total, item) => total + item.qty, 0);
      },
    }),
    {
      name: 'revert-cart',
    }
  )
);

export default useCartStore;