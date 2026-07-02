import "./Cart.css";

function Cart() {
  return (
    <div className="cart">
      <h2>My Cart</h2>

      <hr />

      <p>Chicken Pizza</p>

      <p>₹280</p>

      <hr />

      <p>Subtotal : ₹280</p>

      <p>Tax (5%) : ₹14</p>

      <h3>Total : ₹294</h3>

      <button>Checkout</button>
    </div>
  );
}

export default Cart;