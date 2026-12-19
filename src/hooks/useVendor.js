import { useMemo } from "react";
import { useSubscription } from "./useSubscription.js";
import { subscribeToVendor, subscribeToMenu } from "../services/vendors.js";

export function useVendor(id, category = "All") {
  const v = useSubscription(subscribeToVendor, [id]);
  const m = useSubscription(subscribeToMenu, [id, "All"], []);

  const categories = useMemo(
    () => ["All", ...new Set(m.data.map((i) => i.category).filter(Boolean))],
    [m.data],
  );
  const active = categories.includes(category) ? category : "All";
  const menu = active === "All" ? m.data : m.data.filter((i) => i.category === active);

  return {
    vendor: v.data,
    menu,
    categories,
    loading: v.loading || m.loading,
    error: v.error || m.error,
  };
}