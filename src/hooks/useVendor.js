import { useEffect, useState } from "react";
import { subscribeToVendor, subscribeToMenu } from "../services/vendors.js";

// One vendor plus its menu, both live. Two listeners, so two cleanups.

export function useVendor(vendorId, category = "All") {
const [vendor, setVendor] = useState(undefined);
const [menu, setMenu] = useState([]);
const [allMenu, setAllMenu] = useState([]);
const [error, setError] = useState(null);

  useEffect(() => {
    const stopVendor = subscribeToVendor(vendorId, setVendor, (err) =>
      setError(err.message),
    );
    const stopAll = subscribeToMenu(vendorId, "All", setAllMenu, (err) =>
      setError(err.message),
    );
    return () => {
      stopVendor();
      stopAll();
    };
  }, [vendorId]);

  useEffect(() => {
    const stopMenu = subscribeToMenu(vendorId, category, setMenu, (err) =>
      setError(err.message),
    );
    return () => stopMenu();
  }, [vendorId, category]);

  const categories = useMemo(
    () => ["All", ...new Set(allMenu.map((i) => i.category).filter(Boolean))],
    [allMenu],
  );

  return {
    vendor,
    menu,
    categories,
    loading: vendor === undefined && !error,
    error,
  };
}
