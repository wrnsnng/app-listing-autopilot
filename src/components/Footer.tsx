import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span>Built for indie devs</span>
      <span className={styles.divider}>·</span>
      <a href="https://common-tools.co" target="_blank" rel="noopener noreferrer">
        common-tools.co
      </a>
    </footer>
  );
}
