'use client';
import Link from 'next/link';
import css from './Navigation.module.css';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();
  return (
    <div className={css.navigation}>
      <Link href="/" className={`${css.link} ${pathname === '/' ? css.active : ''}`}>
        Home
      </Link>
      <Link href="/catalog" className={`${css.link} ${pathname === '/catalog' ? css.active : ''}`}>
        Catalog
      </Link>
    </div>
  );
}
