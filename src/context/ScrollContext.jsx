import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollContext = createContext(null);

function resolveHashElement(hash) {
  if (!hash || hash.length < 2) return null;
  try {
    const id = decodeURIComponent(hash.slice(1));
    return document.getElementById(id);
  } catch {
    return null;
  }
}

export function ScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (reduced) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTop = useCallback((immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: immediate ? 'auto' : 'smooth' });
    }
  }, []);

  const scrollToHash = useCallback((targetHash) => {
    const target = resolveHashElement(targetHash);
    if (!target) return false;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    return true;
  }, []);

  const stopScroll = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const startScroll = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  useEffect(() => {
    if (hash) {
      scrollToHash(hash);
    } else {
      scrollToTop(true);
    }
    ScrollTrigger.refresh();
  }, [pathname, hash, scrollToHash, scrollToTop]);

  const value = useMemo(
    () => ({ scrollToTop, scrollToHash, stopScroll, startScroll }),
    [scrollToTop, scrollToHash, stopScroll, startScroll]
  );

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useScrollController() {
  const ctx = useContext(ScrollContext);
  if (ctx) return ctx;
  return {
    scrollToTop: (immediate = false) =>
      window.scrollTo?.({ top: 0, left: 0, behavior: immediate ? 'auto' : 'smooth' }),
    scrollToHash: (targetHash) => {
      const target = resolveHashElement(targetHash);
      target?.scrollIntoView?.({ behavior: 'smooth' });
      return Boolean(target);
    },
    stopScroll: () => {},
    startScroll: () => {},
  };
}
