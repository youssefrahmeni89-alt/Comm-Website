import { useEffect, useState } from 'react'
import { getOrders } from '../api'

export default function Orders() {
  const [orders, setOrders] = useState([])

  useEffect(() => { load() }, [])

  async function load() {
    const res = await getOrders()
    setOrders(res.data)
  }

  return (
    <div>
      <h2>Your Orders</h2>
      {orders.length === 0 && <div>No orders yet</div>}
      <ul>
        {orders.map(o => (
          <li key={o.id} style={{ marginBottom: 12 }}>
            <div><strong>Order #{o.id}</strong> — ${o.total}</div>
            <ul>
              {o.items.map(it => (
                <li key={it.id}>{it.name} × {it.quantity} — ${it.price}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
