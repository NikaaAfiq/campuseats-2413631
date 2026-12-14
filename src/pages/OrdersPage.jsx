import OrderStatus from "../components/OrderStatus.jsx";
import useCart from "../hooks/useCart";
import { useMyOrders } from "../hooks/useMyOrders.js";
import OrderActions from "../components/OrderActions.jsx";

export default function OrdersPage() {
  const { orders, loading, error } = useMyOrders();

  if (orders.length === 0) return <p className="muted">No orders yet.</p>;

  return (
    <>
      <h2 className="section-title">Your orders</h2>
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">
              {order.vendorName} . pickup {order.pickupTime}
            </p>
            <p className="muted">
              {order.items.map((i) => `${i.qty} x ${i.name}`).join(", ")}
            </p>
            <p className="muted">
              Placed{" "}
              {order.createdAt
                ? order.createdAt.toDate().toLocaleString("en-MY")
                : "just-now"}
            </p>
            <p className="price">RM {order.total.toFixed(2)}</p>
            <OrderStatus status={order.status} />
            {order.status === 'Received' && <OrderActions order={order} />}
          </li>
        ))}
      </ul>
    </>
  );
}
