import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Car } from '@/types/Cars';

interface Filters {
  brand: string;
  price: string;
  mileageFrom: string;
  mileageTo: string;
}

const initialFilters: Filters = {
  brand: '',
  price: '',
  mileageFrom: '',
  mileageTo: '',
};

interface CarsState {
  items: Car[];
  favorites: string[];
  filtersDraft: Filters;
  activeFilters: Filters;

  setItems: (cars: Car[], append: boolean) => void;
  toggleFavorite: (carId: string) => void;
  setFiltersDraft: (filters: Filters) => void;
  applyFilters: () => void;
  resetCars: () => void;
  clearFilters: () => void;
}

export const useCarsStore = create<CarsState>()(
  persist(
    set => ({
      items: [],
      favorites: [],
      filtersDraft: initialFilters,
      activeFilters: initialFilters,

      setItems: (newCars, append) =>
        set(state => {
          const combined = append ? [...state.items, ...newCars] : newCars;
          const uniqueCars = combined.filter(
            (car, index, self) => index === self.findIndex(c => c.id === car.id)
          );

          return { items: uniqueCars };
        }),

      resetCars: () => set({ items: [] }),

      toggleFavorite: carId =>
        set(state => ({
          favorites: state.favorites.includes(carId)
            ? state.favorites.filter(id => id !== carId)
            : [...state.favorites, carId],
        })),

      setFiltersDraft: filters => set({ filtersDraft: filters }),

      clearFilters: () =>
        set({
          filtersDraft: { brand: '', price: '', mileageFrom: '', mileageTo: '' },
          activeFilters: { brand: '', price: '', mileageFrom: '', mileageTo: '' },
          items: [],
        }),

      applyFilters: () =>
        set(state => ({
          activeFilters: state.filtersDraft,
          items: [],
        })),
    }),
    {
      name: 'cars-storage',
      partialize: state => ({
        favorites: state.favorites,
        filtersDraft: state.filtersDraft,
      }),
    }
  )
);
