import React, { useState } from 'react'
import { Container, Form, Button, Card } from 'react-bootstrap'
import axiosClient from '../api/axiosClient'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      const res = await axiosClient.post('/auth/signup', form)
      setSuccess('Signup successful! You can now login.')
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed.')
    }
  }

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-100"
        style={{ maxWidth: '480px' }}
      >
        <Card className="p-4 card-glass">
          <h3 className="text-center mb-3" style={{ fontWeight: '600' }}>Create Account</h3>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name (20–60 chars)"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter address (max 400 chars)"
                rows={2}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="8–16 chars, 1 uppercase & 1 special char"
                required
              />
            </Form.Group>

            <Button type="submit" className="w-100 btn-gradient">Signup</Button>

            {error && <p className="text-danger mt-3 text-center">{error}</p>}
            {success && <p className="text-success mt-3 text-center">{success}</p>}
          </Form>
        </Card>
      </motion.div>
    </Container>
  )
}
