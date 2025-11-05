import React, { useState } from 'react'
import { Container, Form, Button, Card } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { loginStart, loginSuccess, loginFail } from '../features/auth/authSlice'
import axiosClient from '../api/axiosClient'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const dispatch = useDispatch()
  const { loading, error } = useSelector((state) => state.auth)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    dispatch(loginStart())
    try {
      const res = await axiosClient.post('/auth/login', form)
      const { token, user } = res.data
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      dispatch(loginSuccess({ token, user }))
      navigate('/') // redirect after login
    } catch (err) {
      dispatch(loginFail(err.response?.data?.message || 'Login failed'))
    }
  }

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-100"
        style={{ maxWidth: '420px' }}
      >
        <Card className="p-4 card-glass">
          <h3 className="text-center mb-3" style={{ fontWeight: '600' }}>Login</h3>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </Form.Group>

            <Button
              type="submit"
              className="w-100 btn-gradient"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </Button>

            {error && (
              <p className="text-danger mt-3 text-center">{error}</p>
            )}
          </Form>
        </Card>
      </motion.div>
    </Container>
  )
}
