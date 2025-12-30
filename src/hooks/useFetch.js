import { useState, useEffect } from 'react';

/**
 * Utility function to simulate network delay
 * @param {number} ms - Milliseconds to delay
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Custom hook to fetch data with loading and error states
 * @param {string} url - The URL to fetch data from
 * @param {number} delayMs - Delay in milliseconds to simulate loading (default: 500)
 * @returns {Object} - Object containing data, loading, and error states
 */
const useFetch = (url, delayMs = 500) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        // Simulate network delay
        await delay(delayMs);

        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        if (isMounted) {
          setData(result);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to fetch data');
          setLoading(false);
        }
      }
    };

    fetchData();

    // Cleanup function to prevent state updates on unmounted component
    return () => {
      isMounted = false;
    };
  }, [url, delayMs]);

  return { data, loading, error };
};

export default useFetch;
