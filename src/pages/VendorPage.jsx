import { Link, useParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { useState } from "react";
import { useEffect } from "react";

function VendorPage() {
  const { id } = useParams();
  const [category, setCategory] = useState("All");
  const { vendor, menu, categories, loading, error } = useVendor(id, category);

    useEffect(() => setCategory("All"), [id]);

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  if (!vendor)
    return (
      <p>
        Vendor not found. <Link to="/">Back to vendors</Link>
      </p>
    );

  // Each cart line must know its vendor, so orders can be split per vendor.
  const items = menu.map((item) => ({
    ...item,
    vendorId: id,
    vendorName: vendor.name,
  }));



  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <MenuList items={items} />
    </section>
  );
}

export default VendorPage;
