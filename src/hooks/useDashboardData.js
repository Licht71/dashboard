import { useState, useEffect } from 'react';
import { fetchDashboardData } from '../services/api';

const useDashboardData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const result = await fetchDashboardData();
      setData(result);
      setLoading(false);
    };
    loadData();
  }, []);

  return { data, loading };
};

export default useDashboardData;