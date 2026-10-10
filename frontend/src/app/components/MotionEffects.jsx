'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const MotionEffects = () => {
  const pathname = usePathname();

  useEffect(() => {
    const cards = document.querySelectorAll('.animated-card');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px 40px 0px' }
    );

    const observeCards = (root) => {
      if (root instanceof Element && root.matches('.animated-card')) {
        observer.observe(root);
      }
      if (root && typeof root.querySelectorAll === 'function') {
        root.querySelectorAll('.animated-card').forEach((card) => observer.observe(card));
      }
    };
    cards.forEach((card) => observer.observe(card));

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(observeCards));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
};

export default MotionEffects;
