import React from 'react';
import { Cat } from '../../types';
import { CatCard } from '../CatCard/CatCard';
import styles from './CatGrid.module.css';

interface CatGridProps {
  cats: Cat[];
  favoriteIds: Set<string>;
  onToggleFavorite: (cat: Cat) => void;
  isLoading: boolean;
  sentinelRef: React.RefObject<HTMLDivElement>;
  showSentinel: boolean;
  emptyMessage?: string;
}

export function CatGrid({
  cats,
  favoriteIds,
  onToggleFavorite,
  isLoading,
  sentinelRef,
  showSentinel,
  emptyMessage,
}: CatGridProps) {
  if (!cats.length && !isLoading && emptyMessage) {
    return (
      <div className={styles.empty}>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        {cats.map((cat) => (
          <CatCard
            key={cat.id}
            cat={cat}
            isFavorited={favoriteIds.has(cat.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
      {showSentinel && (
        <div ref={sentinelRef} className={styles.sentinel}>
          {isLoading && '... загружаем еще котиков ...'}
        </div>
      )}
    </div>
  );
}
