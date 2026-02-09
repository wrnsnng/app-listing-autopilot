import { Sun, Moon, Rocket } from 'lucide-react';
import styles from './Header.module.css';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.logoGroup}>
        <div className={styles.logoIcon}>
          <Rocket size={20} />
        </div>
        <span className={styles.logoText}>Listing Autopilot</span>
        <span className={styles.logoBadge}>MVP</span>
      </div>
      <div className={styles.actions}>
        <button className={styles.themeToggle} onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
