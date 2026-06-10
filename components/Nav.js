import Link from 'next/link';
import styles from '../styles/nav.module.scss';

export default function Nav() {
  return (
    <nav className={styles.topBar}>
      <Link href="/" className={styles.signatureIcon} aria-label="Home" />
      <ul className={styles.navLinks}>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/">Blog</Link></li>
      </ul>
    </nav>
  );
}
