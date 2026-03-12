import Image from 'next/image';
import css from './CarCard.module.css';
import { Car } from '@/types/Cars';
import Link from 'next/link';
import { useCarsStore } from '@/lib/store/useCarsStore';
import Icon from '../ui/Icon/Icon';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const formattedMileage = car.mileage.toLocaleString('uk-UA');
  const { favorites, toggleFavorite } = useCarsStore();
  const isFavorite = favorites.includes(car.id);
  return (
    <>
      <div className={css.imageWrapper}>
        <Image
          src={car.img}
          alt={`${car.brand} ${car.model}`}
          className={css.img}
          width={276}
          height={268}
        />
        <button type="button" className={css.favoriteBtn} onClick={() => toggleFavorite(car.id)}>
          <Icon
            name={isFavorite ? 'icon-heart-filled' : 'icon-heart-outline'}
            className={isFavorite ? css.heartActive : css.heartDefault}
          />
        </button>
      </div>

      <div className={css.info}>
        <div className={css.titleRow}>
          <h3 className={css.titleText}>
            {car.brand} <span className={css.accent}>{car.model}</span>, {car.year}
          </h3>
          <span>${car.rentalPrice}</span>
        </div>

        <p className={css.details}>
          {car.address.split(',')[1]} | {car.address.split(',')[2]} | {car.rentalCompany}
        </p>
        <p className={css.details}>
          {car.type} | {car.model} | {formattedMileage} km
        </p>
      </div>

      <Link href={`/catalog/${car.id}`} className={css.learnMoreBtn}>
        Read more
      </Link>
    </>
  );
}
