import { useState } from "react";
import { useSubscription } from "../hooks/useSubscription.js";
import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
} from "../services/vendors.js";

const EMPTY = {
  name: "",
  description: "",
  price: "",
  category: "",
  photoUrl: "",
};

const FIELDS = ["name", "description", "price", "photoUrl"];

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(
    subscribeToMenu,
    [vendorId, "All"],
    [],
  );
  const [values, setValues] = useState(EMPTY);
  const [error, setError] = useState("");

  const existingCategories = [
    ...new Set(menu.map((i) => i.category).filter(Boolean)),
  ];

  const handleChange = (e) =>
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  async function handleAdd(e) {
    e.preventDefault();
    const price = Number(values.price);
    if (!values.name.trim() || !(price > 0) || !values.category.trim()) {
      return setError("Name, a price above 0 and a category are required.");
    }
    setError("");
    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        category: values.category.trim(),
        price,
        available: true,
      });
      setValues(EMPTY);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">
              {item.name} · RM {Number(item.price).toFixed(2)}
              {item.category && <span className="tag"> {item.category}</span>}
            </p>
            <label>
              <input
                type="checkbox"
                checked={!!item.available}
                onChange={(e) =>
                  setItemAvailable(vendorId, item.id, e.target.checked)
                }
              />
              Available
            </label>
            <button
              type="button"
              className="link danger"
              onClick={() => deleteMenuItem(vendorId, item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {FIELDS.map((f) => (
          <input
            key={f}
            name={f}
            placeholder={f === "photoUrl" ? "Photo link (optional)" : f}
            type={f === "price" ? "number" : "text"}
            step={f === "price" ? "0.01" : undefined}
            value={values[f]}
            onChange={handleChange}
          />
        ))}
        <input
          name="category"
          placeholder="category (e.g. Drinks)"
          list="category-options"
          value={values.category}
          onChange={handleChange}
        />
        <datalist id="category-options">
          {existingCategories.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn">
          Add Item
        </button>
      </form>
    </div>
  );
}

export default MenuManager;
