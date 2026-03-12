import { getAllCars } from '@/lib/api/clientApi/clientApi';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import CarsList from './CarsList.client';

export default async function CatalogPage() {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ['cars'],
    queryFn: () => getAllCars(),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CarsList />
    </HydrationBoundary>
  );
}
