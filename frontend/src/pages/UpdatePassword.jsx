import React, { useState } from 'react'
import { Container, Form, Button, Card } from 'react-bootstrap'
import axiosClient from '../api/axiosClient'
import { motion } from 'framer-motion'

export default function UpdatePassword() {
  const [form, setForm] = useState({ oldPassword: '', newPassword: '' })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)
    try {
      const res = await axiosClient.put('/auth/update-password', form)
      setMessage(res.data.message || 'Password updated successfully')
      setForm({ oldPassword: '', newPassword: '' })
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <motion.div
        className="w-100"
        style={{ maxWidth: '420px' }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="p-4 card-glass">
          <h3 className="text-center mb-3 fw-semibold">Update Password</h3>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Old Password</Form.Label>
              <Form.Control
                type="password"
                name="oldPassword"
                value={form.oldPassword}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>New Password</Form.Label>
              <Form.Control
                type="password"
                name="newPassword"
                value={form.newPassword}
                onChange={handleChange}
                placeholder="8–16 chars, 1 uppercase & 1 special char"
                required
              />
            </Form.Group>

            <Button type="submit" className="w-100 btn-gradient" disabled={loading}>
              {loading ? 'Updating...' : 'Update Password'}
            </Button>

            {message && (
              <p
                className={`mt-3 text-center ${
                  message.toLowerCase().includes('fail') ? 'text-danger' : 'text-success'
                }`}
              >
                {message}
              </p>
            )}
          </Form>
        </Card>
      </motion.div>
    </Container>
  )
}
