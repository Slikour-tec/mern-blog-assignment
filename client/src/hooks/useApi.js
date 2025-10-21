import { useState, useEffect } from 'react';
import API from '../services/api';

export default function useApi(endpoint, { method = 'get', body = null, deps = [] } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const call = async (opts = {}) => {
    setLoading(true); setError(null);
    try {
      const res = await API[method](endpoint, opts.body ?? body ?? undefined, opts.config ?? {});
      setData(res.data);
      return res.data;
    } catch (err) { setError(err.response?.data || err.message); throw err; }
    finally { setLoading(false); }
  };

  useEffect(() => { call(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, deps);
  return { data, loading, error, call, setData };
}
