import { useEffect, useState } from 'react'
import { getCart, removeCartItem, createOrder } from '../api'

export default function Cart() {
  const [items, setItems] = useState([])

  useEffect(() => { fetchCart() }, [])

  async function fetchCart() {
    const res = await getCart()
    setItems(res.data)
  }

  async function removeItem(pid) {
    await removeCartItem(pid)
    fetchCart()
  }

  async function checkout() {
    await createOrder()
    fetchCart()
    alert('Order placed')
  }

  const total = items.reduce((s, it) => s + it.price * it.quantity, 0)

  return (
    <div>
      <h2>Your Cart</h2>
      {items.length === 0 && <div>Cart is empty</div>}
      <ul>
        {items.map(it => (
          <li key={it.productId} style={{ marginBottom: 8 }}>
            <strong>{it.name}</strong> — {it.quantity} × ${it.price}
            <button onClick={() => removeItem(it.productId)} style={{ marginLeft: 8 }}>Remove</button>
          </li>
        ))}
      </ul>
      <div>
        <strong>Total: ${total.toFixed(2)}</strong>
      </div>
      <button onClick={checkout} disabled={items.length === 0}>Checkout</button>
    </div>
  )
}
