'use client';

import { useQuery } from '@tanstack/react-query';
import { useCarsStore } from '@/lib/store/useCarsStore';
import { getAllBrands } from '@/lib/api/clientApi/clientApi';
import css from './SearchBar.module.css';
import CustomSelect from '../ui/FormSelect/FormSelect';
export default function SearchBar() {
  const { filtersDraft, setFiltersDraft, applyFilters } = useCarsStore();

  const { data: brands = [] } = useQuery({
    queryKey: ['brands'],
    queryFn: getAllBrands,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFiltersDraft({
      ...filtersDraft,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (formData: FormData) => {
    applyFilters();
  };

  return (
    <form action={handleSubmit} className={css.searchForm}>
      <div className={css.inputGroup}>
        <CustomSelect
          label="Car brand"
          options={brands.map(brand => ({ value: brand, label: brand }))}
          value={filtersDraft.brand}
          placeholder="Choose a brand"
          onChange={value => setFiltersDraft({ ...filtersDraft, brand: value })}
        />
      </div>

      <div className={css.inputGroup}>
        <CustomSelect
          label="Price per day"
          options={[
            { value: '30', label: '30' },
            { value: '40', label: '40' },
            { value: '50', label: '50' },
            { value: '60', label: '60' },
            { value: '70', label: '70' },
            { value: '80', label: '80' },
          ]}
          value={filtersDraft.price}
          placeholder="Choose a price"
          onChange={value => setFiltersDraft({ ...filtersDraft, price: value })}
        />
      </div>

      <div className={css.inputGroup}>
        <label className={css.label}>Car mileage / km</label>
        <div className={css.mileageInputs}>
          <input
            type="number"
            name="mileageFrom"
            placeholder="From"
            className={css.inputLeft}
            value={filtersDraft.mileageFrom}
            onChange={handleChange}
          />
          <input
            type="number"
            name="mileageTo"
            placeholder="To"
            className={css.inputRight}
            value={filtersDraft.mileageTo}
            onChange={handleChange}
          />
        </div>
      </div>

      <button type="submit" className={css.searchBtn}>
        Search
      </button>
    </form>
  );
}
