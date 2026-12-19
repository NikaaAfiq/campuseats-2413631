import { useState } from "react";
import { useNavigate } from "react-router";
import useCart from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth.js";
import CartItem from "../components/CartItem";
import CheckoutForm from "../components/CheckoutForm";
import { placeOrders } from "../services/orders.js";

function CartPage() {
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handlePlaceOrder(details) {
    setError("");
    try {
      await placeOrders(user, cart, details);
      clearCart();
      navigate("/orders");
    } catch (err) {
      setError(`Could not place the order: ${err.message}`);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your cart is empty. Pick something from the menu.</h2>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div className="card">
        <ul className="cart-list">
          {cart.map((line) => (
            <CartItem
              key={line.item.id}
              line={line}
              onChangeQty={changeQty}
              onRemove={removeFromCart}
            />
          ))}
        </ul>
        <p className="cart-total">Total: RM {total.toFixed(2)}</p>
      </div>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      <CheckoutForm
        defaultName={user?.displayName ?? ""}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}

export default CartPage;