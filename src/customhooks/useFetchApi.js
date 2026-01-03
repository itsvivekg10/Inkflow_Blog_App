import { useEffect, useState } from "react";

function useFetch(url) {
  const [result, setResult] = useState([]);
  const [error, setError] = useState(null);
  const [load, setLoad] = useState(false);
//console.log(url)
const fetchData = async () => {
      try {
        setLoad(true);
        const res = await fetch(url);
        const data = await res.json();
        setResult(data);
        console.log(data)
      } catch (err) {
        setError(err.message);
      } finally {
        setLoad(false);
      }
    };

  useEffect(() => {
    if (!url) return;

    
    fetchData();
  }, [url]);

  return { result, load, error };
}

export default useFetch;
