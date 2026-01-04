export default function Cart({ cart, updateQty, removeItem }) {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.name}</span>

          <input
            type="number"
            value={item.qty}
            onChange={e =>
              updateQty(item.id, Number(e.target.value), item.stock)
            }
          />

          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}
