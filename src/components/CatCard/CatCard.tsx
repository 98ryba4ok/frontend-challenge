import { useRef } from 'react';
import { Cat } from '../../types';
import heartVoid from '../../assets/heart_void.svg';
import heartHovered from '../../assets/heart_hovered.svg';
import heartClicked from '../../assets/heart_clicked.svg';
import styles from './CatCard.module.css';

interface CatCardProps {
  cat: Cat;
  isFavorited: boolean;
  onToggleFavorite: (cat: Cat) => void;
}

export function CatCard({ cat, isFavorited, onToggleFavorite }: CatCardProps) {
  const iconRef = useRef<HTMLImageElement>(null);

  return (
    <div className={styles.card}>
      <img
        src={cat.url}
        alt=""
        className={styles.image}
        loading="lazy"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = 'none';
        }}
      />
      <button
        className={styles.heartButton}
        data-favorited={isFavorited}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(cat);
        }}
        onMouseEnter={() => {
          if (!isFavorited && iconRef.current) {
            iconRef.current.src = heartHovered;
          }
        }}
        onMouseLeave={() => {
          if (!isFavorited && iconRef.current) {
            iconRef.current.src = heartVoid;
          }
        }}
        aria-label={isFavorited ? 'Убрать из любимых' : 'Добавить в любимые'}
      >
        <img
          ref={iconRef}
          src={isFavorited ? heartClicked : heartVoid}
          alt=""
          className={styles.heartIcon}
        />
      </button>
    </div>
  );
}
