import { MutableRefObject, useEffect, useRef } from 'react';

type Options = {
  onIntersect: () => void;
  canLoadMore: boolean;
};

export const useInfiniteScroll = ({ onIntersect, canLoadMore }: Options): MutableRefObject<HTMLDivElement | null> => {
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!canLoadMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          onIntersect();
        }
      },
      { threshold: 1 },
    );

    const node = sentinelRef.current;
    if (node) {
      observer.observe(node);
    }

    return () => {
      if (node) {
        observer.unobserve(node);
      }
      observer.disconnect();
    };
  }, [onIntersect, canLoadMore]);

  return sentinelRef;
};

