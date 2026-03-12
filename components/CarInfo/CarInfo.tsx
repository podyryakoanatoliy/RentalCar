import { Car } from '@/types/Cars';
import css from './CarInfo.module.css';
import Icon from '../ui/Icon/Icon';

interface CarInfoProps {
  car: Car;
}

export default function CarInfo({ car }: CarInfoProps) {
  const conditions = Array.isArray(car.rentalConditions) ? car.rentalConditions : [];
  const accessories = Array.isArray(car.accessories) ? car.accessories : [];
  return (
    <div className={css.rightColumn}>
      <div className={css.headerInfo}>
        <h1 className={css.title}>
          {car.brand} {car.model}, {car.year}
          <span className={css.idLabel}>id: {car.id.slice(0, 4)}</span>
        </h1>
        <p className={css.location}>
          <Icon name="icon-location" className={css.Icon} />
          {car.address.split(',')[1]}, {car.address.split(',')[2]}
          <span className={css.mileage}> Mileage: {car.mileage.toLocaleString()} km</span>
        </p>
        <p className={css.price}>${car.rentalPrice}</p>
        <p className={css.description}>{car.description}</p>
      </div>

      <section className={css.conditions}>
        <h3 className={css.sectionTitle}>Rental Conditions:</h3>
        <ul className={css.conditionsList}>
          {conditions.map((item, index) => (
            <li key={index} className={css.listRowItem}>
              <Icon name="icon-check" className={css.Icon} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={css.section}>
        <h3 className={css.sectionTitle}>Car Specifications:</h3>
        <div className={css.specsGrid}>
          <div className={css.specItem}>
            <div className={css.specLabel}>
              <Icon name="icon-calendar" className={css.specIcon} />
              <span>Year</span>
            </div>
            <span className={css.specValue}>{car.year}</span>
          </div>
          <div className={css.specItem}>
            <div className={css.specLabel}>
              <Icon name="icon-car" className={css.specIcon} />
              <span>Type</span>
            </div>
            <span className={css.specValue}>{car.type}</span>
          </div>
          <div className={css.specItem}>
            <div className={css.specLabel}>
              <Icon name="icon-fuel" className={css.specIcon} />
              <span>Fuel Consumption</span>
            </div>
            <span className={css.specValue}>{car.fuelConsumption}</span>
          </div>
          <div className={css.specItem}>
            <div className={css.specLabel}>
              <Icon name="icon-settings" className={css.specIcon} />
              <span>Engine Size</span>
            </div>
            <span className={css.specValue}>{car.engineSize}</span>
          </div>
        </div>
      </section>

      <section className={css.specifications}>
        <h3 className={css.sectionTitle}>Accessories and functionalities:</h3>
        <ul className={css.conditionsList}>
          {accessories.map((item, index) => (
            <li key={index} className={css.listRowItem}>
              <Icon name="icon-check" className={css.Icon} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
