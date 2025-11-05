import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Form, InputGroup, Button, Table } from 'react-bootstrap'
import axiosClient from '../api/axiosClient'
import { motion } from 'framer-motion'

export default function AdminDashboard() {
  const [data, setData] = useState({ users: [], stores: [] })
  const [stats, setStats] = useState({ total_users: 0, total_stores: 0, total_ratings: 0 })
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchDashboard = async () => {
    setLoading(true)
    try {
      const params = {}
      if (min) params.min = min
      if (max) params.max = max
      const res = await axiosClient.get('/admin/dashboard', { params })
      console.log('Dashboard data:', res.data)

      // Handle both data shapes
      if (Array.isArray(res.data.users) && Array.isArray(res.data.stores)) {
        setData(res.data)
      } else {
        setStats({
          total_users: res.data.total_users ?? 0,
          total_stores: res.data.total_stores ?? 0,
          total_ratings: res.data.total_ratings ?? 0
        })
      }
    } catch (err) {
      console.error('Error loading dashboard:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    console.log('Fetching admin dashboard...')
    fetchDashboard()
  }, [])

  return (
    <Container className="py-4">
      <motion.h2
        className="text-center mb-4 fw-semibold"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        Admin Dashboard
      </motion.h2>

      {/* Summary Cards */}
      <Row className="mb-4">
        <Col md={4}>
          <Card className="card-glass p-3 text-center fade-in">
            <h5>Total Users</h5>
            <h3>
              {data.users.length > 0 ? data.users.length : stats.total_users}
            </h3>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="card-glass p-3 text-center fade-in">
            <h5>Total Stores</h5>
            <h3>
              {data.stores.length > 0 ? data.stores.length : stats.total_stores}
            </h3>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="card-glass p-3 text-center fade-in">
            <h5>Total Ratings</h5>
            <h3>{stats.total_ratings}</h3>
          </Card>
        </Col>
      </Row>

      {/* Filter Form (only relevant if stores data available) */}
      {data.stores.length > 0 && (
        <Form
          className="mb-4 d-flex justify-content-center"
          onSubmit={(e) => {
            e.preventDefault()
            fetchDashboard()
          }}
        >
          <InputGroup style={{ maxWidth: '400px' }}>
            <Form.Control
              type="number"
              placeholder="Min Rating"
              value={min}
              onChange={(e) => setMin(e.target.value)}
            />
            <Form.Control
              type="number"
              placeholder="Max Rating"
              value={max}
              onChange={(e) => setMax(e.target.value)}
            />
            <Button type="submit" className="btn-gradient">
              Filter
            </Button>
          </InputGroup>
        </Form>
      )}

      {/* Store Table (if store list is present) */}
      {data.stores.length > 0 && (
        <Card className="p-3 card-glass">
          <h5 className="fw-semibold mb-3">Stores Overview</h5>
          <div className="table-responsive">
            <Table hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Store Name</th>
                  <th>Address</th>
                  <th>Average Rating</th>
                </tr>
              </thead>
              <tbody>
                {data.stores.map((s, i) => (
                  <tr key={s.id}>
                    <td>{i + 1}</td>
                    <td>{s.name}</td>
                    <td>{s.address}</td>
                    <td>{s.avgRating ? s.avgRating.toFixed(2) : 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card>
      )}

      {loading && <div className="text-center py-4">Loading...</div>}
    </Container>
  )
}
