import { getCarById } from '@/lib/api/clientApi/clientApi';
import Image from 'next/image';
import css from './DetailPage.module.css';
import BookForm from '@/components/BookOrder/BookOrder';
import CarInfo from '@/components/CarInfo/CarInfo';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function DetailPage({ params }: PageProps) {
  const { id } = await params;

  const car = await getCarById(id);
  console.log('Fetched car details:', car);
  // if (!car) {
  //   return <div>Car not found</div>;
  // }

  return (
    <main className={css.mainContent}>
      <div className={css.container}>
        {/* Ліва частина: Фото + Форма */}
        <div className={css.leftColumn}>
          <div className={css.imageWrapper}>
            <Image
              src={car.img}
              width={640}
              height={512}
              alt={`${car.brand} ${car.model}`}
              className={css.carImage}
              priority
            />
          </div>
          <div className={css.formWrapper}>
            <BookForm />
          </div>
        </div>

        {/* Права частина: Детальна інформація */}
        <CarInfo car={car} />
      </div>
    </main>
  );
}
