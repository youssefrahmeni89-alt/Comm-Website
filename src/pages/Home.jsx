import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api'

export default function Home() {
  const [products, setProducts] = useState([])
  const [q, setQ] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts(search) {
    const res = await getProducts(search)
    setProducts(res.data)
  }

  async function onSearch(e) {
    e.preventDefault()
    await fetchProducts(q)
  }

  return (
    <div>
      <h2>Products</h2>
      <form onSubmit={onSearch} style={{ marginBottom: 12 }}>
        <input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
        <button>Search</button>
      </form>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image || 'https://via.placeholder.com/400x300?text=Product'} alt="" style={{ width: '100%', height: 140, objectFit: 'cover' }} />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <Link to={`/products/${p.id}`}>View</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
