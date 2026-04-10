import { useState } from 'react';
import { Tab } from './types';
import { useCats } from './hooks/useCats';
import { useFavorites } from './hooks/useFavorites';
import { Header } from './components/Header/Header';
import { CatGrid } from './components/CatGrid/CatGrid';
import styles from './App.module.css';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const { cats, isLoading, sentinelRef } = useCats();
  const { favoriteIds, favoriteCats, toggleFavorite } = useFavorites();

  const displayedCats = activeTab === 'all' ? cats : favoriteCats;

  return (
    <div className={styles.app}>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main>
        <CatGrid
          cats={displayedCats}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
          isLoading={isLoading}
          sentinelRef={sentinelRef}
          showSentinel={activeTab === 'all'}
          emptyMessage={
            activeTab === 'favorites' ? 'Вы ещё не добавили любимых котиков' : undefined
          }
        />
      </main>
    </div>
  );
}

export default App;
