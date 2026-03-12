import Link from 'next/link';
import Image from 'next/image';
import css from './Hero.module.css';

export default function Hero() {
  return (
    <section className={css.hero}>
      <Image
        src="/images/hero.png"
        alt="Car on a highway"
        fill
        priority
        className={css.bgImage}
        sizes="100vw"
      />

      <div className={css.overlay} />

      <div className={css.container}>
        <div className={css.content}>
          <h1 className={css.title}>Find your perfect rental car</h1>
          <p className={css.subtitle}>Reliable and budget-friendly rentals for any journey</p>
          <Link href="/catalog" className={css.button}>
            View Catalog
          </Link>
        </div>
      </div>
    </section>
  );
}
