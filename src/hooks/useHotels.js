import { useState, useEffect } from 'react';
import { getHotels } from '../services/api';

export const useHotels = (initialParams = {}) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getHotels(params);
        setHotels(response.data);
        setTotalCount(response.count || 0);
      } catch (err) {
        setError('Failed to fetch hotels. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, [params]);

  return { hotels, loading, error, params, setParams, totalCount };
};
