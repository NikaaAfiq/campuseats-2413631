import { useParams, Link, useSearchParams } from "react-router";
import { useVendors } from "../hooks/useVendors.js";
import { useAuth } from "../hooks/useAuth.js";
import MenuList from "../components/MenuList.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

export default function VendorPage() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { vendors, loading, error, reload } = useVendors();
  const { user, loading: authLoading } = useAuth();

  if (loading || authLoading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const vendor = vendors.find((v) => v.id === id);
  if (!vendor) {
    return (
      <div>
        <h2>Vendor not found</h2>
        <Link to="/">Go Back.</Link>
      </div>
    );
  }

  const menu = vendor.menu ?? [];
  const categories = ["All", ...new Set(menu.map((item) => item.category))];

  // remember only logged in user category
  const storageKey = user ? 'ce-category-${user.uid}' : null;
  const saved = storageKey ? localStorage.getItem(storageKey) : null;

  // URL wins, then saved value, then "All"
  const cat = searchParams.get("cat") ?? saved;
  const selected = categories.includes(cat) ? cat : "All";

  const visible =
    selected === "All" ? menu : menu.filter((i) => i.category === selected);

  function handleSelect(c) {
    if (storageKey) localStorage.setItem(storageKey, c);
    if (c === "All") setSearchParams({});
    else setSearchParams({ cat: c });
  }

  return (
    <>
      <h2 className="section-title">{vendor.name}</h2>
      <CategoryFilter
        categories={categories}
        selected={selected}
        onSelect={handleSelect}
      />
      <MenuList items={visible} />
    </>
  );
}
