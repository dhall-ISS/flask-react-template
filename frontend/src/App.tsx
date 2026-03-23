import React, {useEffect, useState} from 'react';

type HealthResponse = {status: string};

export default function App() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const run = async () => {
      try {
        setError('');
        const res = await fetch(`${apiBaseUrl ?? ''}/health`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as HealthResponse;
        setHealth(json);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Unknown error');
      }
    };
    run();
  }, [apiBaseUrl]);

  return (
    <div style={{padding: 24, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Arial'}}>
      <h1 style={{marginTop: 0}}>Template Project</h1>
      <p>Backend base: {apiBaseUrl ?? '(not set)'}</p>
      {health ? <p>Health: {health.status}</p> : null}
      {error ? <p style={{color: 'red'}}>Error: {error}</p> : null}
    </div>
  );
}

