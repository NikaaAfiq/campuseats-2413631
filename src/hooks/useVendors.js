import { useEffect, useState, useCallback } from "react";
import { subscribeToVendors } from "../services/vendors";

export function useVendors() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  //useVendors

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    const unsubscribe = subscribeToVendors(
      (data) => { setVendors(data); setLoading(false)},
      (err) => {setError(err.message); setLoading(false)},
    )

    return unsubscribe // stop listening when the component unmounts
  }, [reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  return { vendors, loading, error, reload };
}

export default useVendors;
