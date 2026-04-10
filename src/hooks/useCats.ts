import { useState, useEffect, useRef, useCallback } from 'react';
import { Cat } from '../types';

const API_URL = 'https://api.thecatapi.com/v1/images/search';
const LIMIT = 15;

export function useCats() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const seenIds = useRef<Set<string>>(new Set());
  const sentinelRef = useRef<HTMLDivElement>(null);

  const fetchCats = useCallback(async (pageNum: number) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}?limit=${LIMIT}&page=${pageNum}`);
      const data: Cat[] = await res.json();
      if (!data.length) {
        setHasMore(false);
        return;
      }
      const fresh = data.filter((cat) => !seenIds.current.has(cat.id));
      fresh.forEach((cat) => seenIds.current.add(cat.id));
      setCats((prev) => [...prev, ...fresh]);
    } catch (e) {
      console.error('Ошибка загрузки котиков:', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCats(page);
  }, [page, fetchCats]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading && hasMore) {
          setPage((p) => p + 1);
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isLoading, hasMore]);

  return { cats, isLoading, sentinelRef };
}
