import { useRouter } from 'next/router';
import { useState, useEffect, useCallback } from 'react';
import { useAtom } from 'jotai';
import { favouritesAtom, searchHistoryAtom } from '@/store';
import { getFavourites, getHistory } from '@/lib/userData';
import { isAuthenticated, waitForAuth } from '@/lib/authenticate';

const PUBLIC_PATHS = ['/', '/_error', '/login', '/register'];

export default function RouteGuard({ children }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [, setFavouritesList] = useAtom(favouritesAtom);
  const [, setSearchHistory] = useAtom(searchHistoryAtom);

  const updateAtoms = useCallback(async () => {
    try {
      setFavouritesList(await getFavourites());
      setSearchHistory(await getHistory());
    } catch (err) {
      console.error("Failed to load user data:", err);
    }
  }, [setFavouritesList, setSearchHistory]);

  const authCheck = useCallback(async (url) => {
    // Wait for Firebase to restore a saved session before deciding
    await waitForAuth();
    const path = url.split('?')[0];
    const isPublic = PUBLIC_PATHS.includes(path);

    if (!isAuthenticated() && !isPublic) {
      setAuthorized(false);
      router.push('/login');
    } else {
      if (isAuthenticated()) {
        await updateAtoms();
      }
      setAuthorized(true);
    }
  }, [router, updateAtoms]);

  useEffect(() => {
    authCheck(router.pathname);

    const handleRouteChange = (url) => authCheck(url);
    router.events.on('routeChangeComplete', handleRouteChange);

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [authCheck, router.events, router.pathname]);

  return authorized ? <>{children}</> : null;
}