import React, { useEffect, useState } from 'react';

const useFetch = (url) => {
  const [data, setData] = useState([]); // ✅ useState should use array destructuring, not object

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(url);
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.error('Fetch error:', error);
      }
    };

    fetchData();
  }, [url]); // ✅ No need to include setData in dependency array

  return { data };
};

export default useFetch;
