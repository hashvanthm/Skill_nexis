export default function CartDrawer({ cart, onUpdateQty, onCheckout, status }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <aside className="cart-card">
      <h2>Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</h2>
      {cart.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item._id}>
              <div>
                <strong>{item.title}</strong>
                <div className="muted">${item.price} each</div>
              </div>
              <div className="qty-controls">
                <button onClick={() => onUpdateQty(item._id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => onUpdateQty(item._id, item.quantity + 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="cart-total">
        <span>Total</span>
        <strong>${total}</strong>
      </div>
      <button className="checkout-btn" disabled={cart.length === 0} onClick={onCheckout}>
        Place Order
      </button>
      {status && <p className="status">{status}</p>}
    </aside>
  );
}
