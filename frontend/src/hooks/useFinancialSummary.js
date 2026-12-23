import { useCallback, useEffect, useState } from 'react';
import { userAPI } from '../services/api';

export function useFinancialSummary(groupId = null) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSummary = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = groupId != null ? { groupId } : {};
      const res = await userAPI.getFinancialSummary(params);
      setSummary(res.data);
    } catch (err) {
      setError(err);
      setSummary(null);
    } finally {
      setLoading(false);
    }
  }, [groupId]);

  useEffect(() => {
    fetchSummary();
    const handleRefresh = () => fetchSummary();
    window.addEventListener('splitnest:refresh-financial', handleRefresh);
    return () => {
      window.removeEventListener('splitnest:refresh-financial', handleRefresh);
    };
  }, [fetchSummary]);

  return { summary, loading, error, refetch: fetchSummary };
}
