require('dotenv').config()
const express = require('express')
const path = require('path')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cors = require('cors')
const { run, get, all, init } = require('./db')

const PORT = process.env.PORT || 4000
const JWT_SECRET = process.env.JWT_SECRET || 'secret'

const app = express()
app.use(cors())
app.use(express.json())

async function start() {
  await init()

  app.post('/api/register', async (req, res) => {
    try {
      const { name, email, password } = req.body
      if (!email || !password) return res.status(400).json({ error: 'Missing fields' })
      const hashed = await bcrypt.hash(password, 10)
      const result = await run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name || null, email, hashed])
      const userId = result.lastID
      const token = jwt.sign({ userId }, JWT_SECRET)
      res.json({ token, userId })
    } catch (err) {
      if (err && err.message && err.message.includes('UNIQUE')) {
        return res.status(400).json({ error: 'Email already registered' })
      }
      res.status(500).json({ error: 'Server error' })
    }
  })

  app.post('/api/login', async (req, res) => {
    try {
      const { email, password } = req.body
      const user = await get('SELECT * FROM users WHERE email = ?', [email])
      if (!user) return res.status(400).json({ error: 'Invalid credentials' })
      const ok = await bcrypt.compare(password, user.password)
      if (!ok) return res.status(400).json({ error: 'Invalid credentials' })
      const token = jwt.sign({ userId: user.id }, JWT_SECRET)
      res.json({ token, userId: user.id, name: user.name, email: user.email })
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  })

  function auth(req, res, next) {
    const h = req.headers.authorization
    if (!h) return res.status(401).json({ error: 'Unauthorized' })
    const parts = h.split(' ')
    if (parts.length !== 2) return res.status(401).json({ error: 'Unauthorized' })
    const token = parts[1]
    try {
      const payload = jwt.verify(token, JWT_SECRET)
      req.userId = payload.userId
      next()
    } catch (err) {
      res.status(401).json({ error: 'Invalid token' })
    }
  }

  app.get('/api/products', async (req, res) => {
    try {
      const q = req.query.q
      if (q) {
        const rows = await all('SELECT * FROM products WHERE name LIKE ? OR description LIKE ?', [`%${q}%`, `%${q}%`])
        res.json(rows)
      } else {
        const rows = await all('SELECT * FROM products')
        res.json(rows)
      }
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  })

  app.get('/api/products/:id', async (req, res) => {
    try {
      const p = await get('SELECT * FROM products WHERE id = ?', [req.params.id])
      if (!p) return res.status(404).json({ error: 'Not found' })
      res.json(p)
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  })

  app.get('/api/cart', auth, async (req, res) => {
    try {
      const items = await all(
        `SELECT ci.product_id as productId, ci.quantity, p.name, p.description, p.price, p.image
         FROM cart_items ci
         JOIN products p ON p.id = ci.product_id
         WHERE ci.user_id = ?`,
        [req.userId]
      )
      res.json(items)
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  })

  app.post('/api/cart', auth, async (req, res) => {
    try {
      const { productId, quantity } = req.body
      const q = Math.max(1, parseInt(quantity) || 1)
      const existing = await get('SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?', [req.userId, productId])
      if (existing) {
        await run('UPDATE cart_items SET quantity = quantity + ? WHERE id = ?', [q, existing.id])
      } else {
        await run('INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)', [req.userId, productId, q])
      }
      res.json({ ok: true })
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  })

  app.delete('/api/cart/:productId', auth, async (req, res) => {
    try {
      await run('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?', [req.userId, req.params.productId])
      res.json({ ok: true })
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  })

  app.post('/api/orders', auth, async (req, res) => {
    try {
      const items = await all('SELECT ci.product_id as productId, ci.quantity, p.price FROM cart_items ci JOIN products p ON p.id = ci.product_id WHERE ci.user_id = ?', [req.userId])
      if (!items || !items.length) return res.status(400).json({ error: 'Cart empty' })
      let total = 0
      for (const it of items) total += it.price * it.quantity
      const orderRes = await run('INSERT INTO orders (user_id, total) VALUES (?, ?)', [req.userId, total])
      const orderId = orderRes.lastID
      for (const it of items) {
        await run('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)', [orderId, it.productId, it.quantity, it.price])
      }
      await run('DELETE FROM cart_items WHERE user_id = ?', [req.userId])
      res.json({ ok: true, orderId })
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  })

  app.get('/api/orders', auth, async (req, res) => {
    try {
      const orders = await all('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [req.userId])
      for (const o of orders) {
        const items = await all('SELECT oi.*, p.name, p.description FROM order_items oi JOIN products p ON p.id = oi.product_id WHERE oi.order_id = ?', [o.id])
        o.items = items
      }
      res.json(orders)
    } catch (err) {
      res.status(500).json({ error: 'Server error' })
    }
  })

  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`))
}

start().catch(err => {
  console.error('Failed to start server', err)
  process.exit(1)
})
