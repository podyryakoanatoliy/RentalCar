import { Car } from '@/types/Cars';
import { api } from '../api/api';

interface GetAllCarsResponse {
  cars: Car[];
  totalCars: number;
  page: number;
  totalPages: number;
}

export const getAllCars = async (
  filters: {
    brand?: string;
    price?: string;
    mileageFrom?: string;
    mileageTo?: string;
  } = {},
  page: number = 1
): Promise<GetAllCarsResponse> => {
  const { brand, price, mileageFrom, mileageTo } = filters;

  const { data } = await api.get<GetAllCarsResponse>('/cars', {
    params: {
      page,
      limit: 12,
      ...(brand && { brand }),
      ...(price && { rentalPrice: price }),
      ...(mileageFrom && { minMileage: mileageFrom }),
      ...(mileageTo && { maxMileage: mileageTo }),
    },
  });

  return data;
};

export const getAllBrands = async (): Promise<string[]> => {
  const { data } = await api.get<string[]>('/brands');
  return data;
};

export const getCarById = async (id: string): Promise<Car> => {
  const { data } = await api.get<Car>(`/cars/${id}`);
  return data;
};
