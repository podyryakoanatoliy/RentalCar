'use client';

import CarCard from '@/components/CarCard/CarCard';
import { getAllCars } from '@/lib/api/clientApi/clientApi';
import { useCarsStore } from '@/lib/store/useCarsStore';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import css from './CardList.module.css';
import SearchBar from '@/components/SearchBar/SearchBar';

export default function CarsList() {
  const [page, setPage] = useState(1);
  const activeFilters = useCarsStore(state => state.activeFilters);
  const { setItems, items, resetCars, clearFilters } = useCarsStore();

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['cars', activeFilters, page],
    queryFn: () => getAllCars(activeFilters, page),
    placeholderData: keepPreviousData,
  });
  useEffect(() => {
    setPage(1);
  }, [activeFilters]);

  useEffect(() => {
    if (data?.cars) {
      setItems(data.cars, page > 1);
    }
  }, [data, page, setItems]);

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };
  const hasMore = data?.cars && data.cars.length === 12;

  const handleReset = () => {
    clearFilters();
    setPage(1);
  };

  return (
    <div className={css.container}>
      <SearchBar />

      {isLoading && page === 1 ? (
        <div className={css.centered}>
          <h1>Please wait, your cards are loading...</h1>
        </div>
      ) : items.length === 0 ? (
        <div className={css.noResults}>
          <h2>No cars found matching your criteria.</h2>
          <button type="button" className={css.resetBtn} onClick={handleReset}>
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <ul className={css.list}>
            {items.map(car => (
              <li key={car.id} className={css.listItem}>
                <CarCard car={car} />
              </li>
            ))}
          </ul>
        </>
      )}

      {hasMore && (
        <button
          type="button"
          className={css.loadMoreBtn}
          onClick={handleLoadMore}
          disabled={isFetching}
        >
          {isFetching ? 'Loading...' : 'Load more'}
        </button>
      )}
    </div>
  );
}
