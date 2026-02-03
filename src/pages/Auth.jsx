import { useState } from 'react'
import { login, register, setAuthToken } from '../api'

export default function Auth({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  async function submit(e) {
    e.preventDefault()
    try {
      const fn = isLogin ? login : register
      const payload = isLogin ? { email, password } : { name, email, password }
      const res = await fn(payload)
      const token = res.data.token
      localStorage.setItem('token', token)
      setAuthToken(token)
      onAuth && onAuth(token)
    } catch (err) {
      alert(err?.response?.data?.error || 'Auth failed')
    }
  }

  return (
    <div>
      <h2>{isLogin ? 'Login' : 'Register'}</h2>
      <form onSubmit={submit}>
        {!isLogin && <div><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} /></div>}
        <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <button>{isLogin ? 'Login' : 'Register'}</button>
      </form>
      <button onClick={() => setIsLogin(!isLogin)} style={{ marginTop: 8 }}>{isLogin ? 'Switch to Register' : 'Switch to Login'}</button>
    </div>
  )
}
