import { useCallback, useEffect, useState } from 'react';
import { api } from './api';

/**
 * Loads `path` from the API. Returns { data, error, loading, refreshing, reload, refresh }.
 * Pass path = null to skip (e.g. until a param or login is available).
 *
 * State only changes when a request finishes (no synchronous setState inside the effect);
 * `loading` is derived: true while the stored result belongs to an older path/request.
 */
export function useApi(path, { auth = false } = {}) {
  const [result, setResult] = useState({ path: null, nonce: -1, data: null, error: null });
  const [nonce, setNonce] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!path) return undefined;
    let alive = true;
    api(path, { auth })
      .then((data) => {
        if (alive) setResult({ path, nonce, data, error: null });
      })
      .catch((error) => {
        // a failed pull-to-refresh keeps the data already on screen
        if (alive) setResult((prev) => ({ path, nonce, data: prev.path === path ? prev.data : null, error }));
      })
      .finally(() => {
        if (alive) setRefreshing(false);
      });
    return () => {
      alive = false;
    };
  }, [path, auth, nonce]);

  const current = result.path === path;
  const stale = !!path && (!current || result.nonce !== nonce);

  const reload = useCallback(() => setNonce((n) => n + 1), []);
  const refresh = useCallback(() => {
    setRefreshing(true);
    setNonce((n) => n + 1);
  }, []);

  return {
    data: current ? result.data : null,
    error: current && !stale ? result.error : null,
    loading: stale && !refreshing,
    refreshing,
    reload,
    refresh,
  };
}
