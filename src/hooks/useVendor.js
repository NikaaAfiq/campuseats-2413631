import { useMemo } from "react";
import { useSubscription } from "./useSubscription.js";
import { subscribeToVendor, subscribeToMenu } from "../services/vendors.js";
import { filterMenu } from "../filterMenu.js";

export function useVendor(id, category = "All") {
  const v = useSubscription(subscribeToVendor, [id]);
  const m = useSubscription(subscribeToMenu, [id, "All"], []);

  const categories = useMemo(
    () => ["All", ...new Set(m.data.map((i) => i.category).filter(Boolean))],
    [m.data],
  );
  const active = categories.includes(category) ? category : "All";
  const menu = useMemo(() => filterMenu(m.data, active), [m.data, active]);

  return {
    vendor: v.data,
    menu,
    categories,
    loading: v.loading || m.loading,
    error: v.error || m.error,
  };
}