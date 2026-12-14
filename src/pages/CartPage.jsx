import { useNavigate } from "react-router";
import useCart from "../hooks/useCart";
import CartItem from "../components/CartItem";
import CheckoutForm from "../components/CheckoutForm";
import { useContext, useState } from 'react';
import {useAuth} from '../hooks/useAuth.js';
import { placeOrders } from '../services/orders.js';
import { CartContext } from "../context/cart-context.js";



function CartPage() {
  const { cart, total, handleChangeQty, handleRemove, clearCart } = useContext(CartContext);
  const { user } = useAuth()
  const [error, setError] = useState('')

  async function handlePlaceOrder(details) {
    setError('')
    try {
      await placeOrders(user, cart, details);
      clearCart();
      navigate("/orders");
    } catch (err) {
      setError(`Could not place the order: ${err.message}`);
    }
  }

  function onPlaceOrder(details) {
    handlePlaceOrder(details);
    navigate("/orders");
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
              onChangeQty={handleChangeQty}
              onRemove={handleRemove}
            />
          ))}
        </ul>
        <p className="cart-total">Total: RM {total.toFixed(2)}</p>
      </div>

      {error && <p className="field-error" role="alert">{error}</p>}

      <CheckoutForm
        defaultName={user?.displayName ?? ""}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>

    
  );
}

export default CartPage;