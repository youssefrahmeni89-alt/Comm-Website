import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProduct, addToCart } from '../api'

export default function ProductDetails() {
  const { id } = useParams()
  const nav = useNavigate()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    getProduct(id).then(r => setProduct(r.data))
  }, [id])

  async function handleAdd() {
    await addToCart({ productId: parseInt(id, 10), quantity: qty })
    nav('/cart')
  }

  if (!product) return <div>Loading...</div>

  return (
    <div>
      <h2>{product.name}</h2>
      <img src={product.image || 'https://via.placeholder.com/400x300?text=Product'} alt="" style={{ width: 300 }} />
      <p>{product.description}</p>
      <p>${product.price}</p>
      <div>
        <input type="number" min={1} value={qty} onChange={e => setQty(e.target.value)} />
        <button onClick={handleAdd}>Add to cart</button>
      </div>
    </div>
  )
}
