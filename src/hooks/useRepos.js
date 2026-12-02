import { useEffect, useState } from 'react';
import { getRepos } from '../lib/github';
import { useLocalStorage } from './useLocalStorage';

const TTL = 10 * 60 * 1000;

export function useRepos(username) {
  const [cache, setCache] = useLocalStorage(
    `repos:${username}`,
    null,
  );

  const [result, setResult] = useState(null);

  useEffect(() => {
    let ignore = false;

    if (
      cache &&
      Date.now() - cache.time < TTL
    ) {
      setResult({
        username,
        repos: cache.data,
      });

      return () => {
        ignore = true;
      };
    }

    getRepos(username)
      .then((repos) => {
        if (ignore) return;

        setCache({
          time: Date.now(),
          data: repos,
        });

        setResult({
          username,
          repos,
        });
      })
      .catch((error) => {
        if (!ignore) {
          setResult({
            username,
            error,
          });
        }
      });

    return () => {
      ignore = true;
    };
  }, [username, cache, setCache]);

  const loading =
    result?.username !== username;

  return {
    ...result,
    loading,
  };
}