import { Link, useNavigate } from "react-router-dom";
import BackLink from "../../components/common/BackLink.jsx";
import PageHeader from "../../components/common/PageHeader.jsx";
import { money, generateKey } from "../../utils/utils.js";
// import { cartItems } from "../../data/mock.js";
import { getItemsFromCart, increaseQuantityOfItem, reduceQuantityOfItem, removeItem, clearCart } from "../../utils/cart.js";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { createOrder, createOrderedItem } from "../../api/order.api.js";

export default function CartPage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [isPlacing, setIsPlacing] = useState(false);
  const [error, setError] = useState("");
  const idempotencyKeyRef = useRef(generateKey());

  useEffect(() => {
    setCartItems(getItemsFromCart());
  }, []);

  const total = cartItems.reduce((sum, i) => sum + i.item_price * i.quantity, 0);

  function reduce(item) {
    reduceQuantityOfItem(item);
    const items = getItemsFromCart();
    setCartItems(items);
  }
  
  function increase(item) {
    increaseQuantityOfItem(item);
    const items = getItemsFromCart();
    setCartItems(items);
  }
  
  function remove(item) {
    removeItem(item);
    const items = getItemsFromCart();
    setCartItems(items)
  }

  async function placeOrder() {
    if (cartItems.length === 0) return;
    if (!currentUser) {
      navigate("/auth/login");
      return;
    }

    setIsPlacing(true);
    setError("");

    try {
      const restro_id = cartItems[0].restro_id;
      const orderPayload = {
        user_id: currentUser.user_id,
        restro_id,
        total_amount: total,
        order_status: "PLACED",
      };

      const { order } = await createOrder(orderPayload, idempotencyKeyRef.current);

      // Add each cart item as an ordered item
      await Promise.all(
        cartItems.map((item) =>
          createOrderedItem({
            order_id: order.order_id,
            menu_item_id: item.menu_item_id,
            item_name: item.item_name,
            item_price: item.item_price,
            quantity: item.quantity,
          })
        )
      );

      // Success: clear cart, generate a fresh key for next order, redirect
      clearCart();
      idempotencyKeyRef.current = generateKey();
      navigate(`/customer/orders/${order.order_id}`);
    } catch (err) {
      // Keep the same key so a retry is idempotent
      setError(err.message || "Failed to place order. Please try again.");
    } finally {
      setIsPlacing(false);
    }
  }

  return (
    <div className="page-container py-8">
      <BackLink to="/customer/home">Back to restaurants</BackLink>
      <PageHeader title="Your cart" subtitle="IIT Kharagpur" />
      <div className="card">
        <table className="table-basic">
          <thead>
            <tr>
              <th>Item</th>
              <th>Quantity</th>
              <th>Price</th>
              <th className="text-right">Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.item_id}>
                <td>{item.item_name}</td>
                <td>
                  <div className="inline-flex items-center gap-3 rounded-md border px-2 py-1">
                    <button onClick={()=>reduce(item)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={()=>increase(item)}>+</button>
                  </div>
                </td>
                <td>{money(item.item_price)}</td>
                <td className="text-right">{money(item.item_price * item.quantity)}</td>
                <td className="text-right">
                  <button onClick={()=>remove(item)} className="text-sm" style={{ color: "var(--danger)" }}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Total payable</span>
          <span className="text-2xl font-semibold">{money(total)}</span>
        </div>
        <div className="mt-5 flex justify-end gap-3">
          <Link to="/customer/home" className="btn btn-ghost">Add more items</Link>
          <button
            className="btn btn-primary"
            onClick={placeOrder}
            disabled={isPlacing || cartItems.length === 0}
          >
            {isPlacing ? "Placing..." : "Place order"}
          </button>
        </div>
      </div>
      {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
    </div>
  );
}
