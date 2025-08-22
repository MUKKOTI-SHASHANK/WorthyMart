import { create } from 'zustand';

const useFilterStore = create((set) => ({
  priceRange: [0, 100],
  sizes: [],
  sortKey: 'featured',
  
  setPriceRange: (range) => set({ priceRange: range }),
  
  setSizes: (sizes) => set({ sizes }),
  
  toggleSize: (size) => set((state) => ({
    sizes: state.sizes.includes(size)
      ? state.sizes.filter(s => s !== size)
      : [...state.sizes, size]
  })),
  
  setSortKey: (sortKey) => set({ sortKey }),
  
  reset: () => set({
    priceRange: [0, 100],
    sizes: [],
    sortKey: 'featured'
  }),
}));

export default useFilterStore;