import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Auth from './pages/Auth'
import Orders from './pages/Orders'
import { setAuthToken } from './api'
import './App.css'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    setAuthToken(token)
  }, [token])

  function handleLogout() {
    localStorage.removeItem('token')
    setToken(null)
  }

  return (
    <BrowserRouter>
      <header style={{ display: 'flex', gap: 12, padding: 12, borderBottom: '1px solid #eee' }}>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
        {!token ? <Link to="/auth">Login</Link> : <button onClick={handleLogout}>Logout</button>}
      </header>
      <main style={{ padding: 12 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/auth" element={<Auth onAuth={t => setToken(t)} />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
