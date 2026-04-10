import { Tab } from '../../types';
import styles from './Header.module.css';

interface HeaderProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className={styles.header}>
      <button
        className={`${styles.tab} ${activeTab === 'all' ? styles.activeTab : ''}`}
        onClick={() => onTabChange('all')}
      >
        Все котики
      </button>
      <button
        className={`${styles.tab} ${activeTab === 'favorites' ? styles.activeTab : ''}`}
        onClick={() => onTabChange('favorites')}
      >
        Любимые котики
      </button>
    </header>
  );
}
