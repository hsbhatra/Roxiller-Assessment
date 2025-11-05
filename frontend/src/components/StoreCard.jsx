import React, { useState } from 'react'
import { Card, Button, Form } from 'react-bootstrap'
import { motion } from 'framer-motion'
import axiosClient from '../api/axiosClient'

export default function StoreCard({ store, refresh }) {
  const [rating, setRating] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!rating) return setMessage('Please select a rating between 1–5')
    setLoading(true)
    setMessage('')
    try {
      await axiosClient.post('/ratings', { store_id: store.id, value: Number(rating) })
      setMessage('Rating submitted successfully!')
      setRating('')
      refresh()
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to submit rating.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      className="col-md-4 col-sm-6 mb-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="p-3 card-glass">
        <Card.Body>
          <Card.Title className="fw-semibold">{store.name}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">{store.address}</Card.Subtitle>
          <p className="mb-2">Avg Rating: <strong>{store.avgRating ?? 'N/A'}</strong></p>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="d-flex align-items-center">
              <Form.Select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                style={{ maxWidth: '100px' }}
              >
                <option value="">Rate</option>
                {[1,2,3,4,5].map(n => <option key={n}>{n}</option>)}
              </Form.Select>
              <Button
                type="submit"
                className="btn-gradient ms-3"
                disabled={loading}
              >
                {loading ? '...' : 'Submit'}
              </Button>
            </Form.Group>
          </Form>

          {message && (
            <p
              className={`mt-2 ${message.includes('fail') || message.includes('Please') ? 'text-danger' : 'text-success'}`}
            >
              {message}
            </p>
          )}
        </Card.Body>
      </Card>
    </motion.div>
  )
}
