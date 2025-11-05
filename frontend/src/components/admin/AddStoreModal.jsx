import React, { useState } from 'react'
import { Modal, Button, Form } from 'react-bootstrap'
import axiosClient from '../../api/axiosClient'

export default function AddStoreModal({ show, onHide, onCreated }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await axiosClient.post('/stores', form) // Admin can add stores
      onCreated(res.data.store)
      setForm({ name: '', email: '', address: '' })
      onHide()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create store')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add New Store</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Store Name</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Store Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Address</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="address"
              value={form.address}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {error && <div className="text-danger small">{error}</div>}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Cancel
          </Button>
          <Button type="submit" className="btn-gradient" disabled={loading}>
            {loading ? 'Creating...' : 'Add Store'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}