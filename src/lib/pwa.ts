import { useEffect, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import type { JournalArticle } from '../content/journal';

export const JOURNAL_ARTICLES_CACHE = 'byral-journal-articles-v1';
const CACHED_SLUGS_STORAGE_KEY = 'byral_cached_journal_slugs';
const CACHE_UPDATED_EVENT = 'byral-journal-cache-updated';

interface CachedArticlePayload {
  article: JournalArticle;
  cachedAt: string;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let swRegistered = false;

export function registerServiceWorker() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator) || swRegistered) {
    return;
  }
  swRegistered = true;

  try {
    registerSW({
      immediate: true,
      onRegisteredSW() {
        // Service worker active for offline caching
      },
      onRegisterError() {
        // Ignore registration error in restricted preview contexts
      },
    });
  } catch {
    // Graceful no-op if SW registration is blocked by browser settings
  }
}

function readStoredSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CACHED_SLUGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function writeStoredSlugs(slugs: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CACHED_SLUGS_STORAGE_KEY, JSON.stringify(slugs));
  } catch {
    // Ignore storage quota errors
  }
}

function extractSlugFromCacheUrl(url: string): string | null {
  const match = url.match(/\/journal-cache\/([^/]+)\.json$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export async function getCachedJournalSlugs(): Promise<string[]> {
  const fallback = readStoredSlugs();
  if (typeof window === 'undefined' || !('caches' in window)) {
    return fallback;
  }

  try {
    const cache = await window.caches.open(JOURNAL_ARTICLES_CACHE);
    const keys = await cache.keys();
    const slugsFromCache = keys
      .map((req) => extractSlugFromCacheUrl(req.url))
      .filter((slug): slug is string => Boolean(slug));

    const merged = Array.from(new Set([...slugsFromCache, ...fallback]));
    if (slugsFromCache.length > 0) {
      writeStoredSlugs(slugsFromCache);
      return slugsFromCache;
    }
    return merged;
  } catch {
    return fallback;
  }
}

export async function cacheJournalArticle(article: JournalArticle): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  const existing = readStoredSlugs();
  if (!existing.includes(article.slug)) {
    writeStoredSlugs([...existing, article.slug]);
  }

  let storedInCacheApi = false;

  if ('caches' in window) {
    try {
      const cache = await window.caches.open(JOURNAL_ARTICLES_CACHE);
      const payload: CachedArticlePayload = {
        article,
        cachedAt: new Date().toISOString(),
      };
      const cacheUrl = `/journal-cache/${encodeURIComponent(article.slug)}.json`;
      await cache.put(
        cacheUrl,
        new Response(JSON.stringify(payload), {
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'public, max-age=7776000',
          },
        })
      );
      storedInCacheApi = true;
    } catch {
      storedInCacheApi = false;
    }
  }

  // Warm the Service Worker route cache for direct offline reloads on /journal/:slug
  if (navigator.onLine && 'serviceWorker' in navigator) {
    fetch(`/journal/${encodeURIComponent(article.slug)}`, {
      method: 'GET',
      credentials: 'same-origin',
    }).catch(() => {});
  }

  window.dispatchEvent(new CustomEvent(CACHE_UPDATED_EVENT));
  return storedInCacheApi;
}

export async function readCachedJournalArticle(
  slug: string
): Promise<CachedArticlePayload | null> {
  if (typeof window === 'undefined' || !('caches' in window)) return null;

  try {
    const cache = await window.caches.open(JOURNAL_ARTICLES_CACHE);
    const match = await cache.match(`/journal-cache/${encodeURIComponent(slug)}.json`);
    if (!match) return null;
    const data = (await match.json()) as CachedArticlePayload;
    return data && data.article ? data : null;
  } catch {
    return null;
  }
}

export function useCachedJournalSlugs() {
  const [slugs, setSlugs] = useState<string[]>(() => readStoredSlugs());

  useEffect(() => {
    let active = true;
    const sync = () => {
      getCachedJournalSlugs().then((list) => {
        if (active) setSlugs(list);
      });
    };

    sync();
    window.addEventListener(CACHE_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);

    return () => {
      active = false;
      window.removeEventListener(CACHE_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return slugs;
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}
