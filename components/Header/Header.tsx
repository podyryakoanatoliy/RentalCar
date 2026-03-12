import Link from 'next/link';
import Navigation from '../Navigation/Navigation';
import Icon from '../ui/Icon/Icon';
import css from './Header.module.css';

export default function Header() {
  return (
    <header className={css.header}>
      <div className={css.container}>
        <Link href="/" className={css.logo}>
          <Icon name="icon-logo" className={css.logoSvg} />
        </Link>
        <Navigation />
      </div>
    </header>
  );
}
