import React, { useEffect, useState } from 'react'
import { Container, Card, Table } from 'react-bootstrap'
import { motion } from 'framer-motion'
import axiosClient from '../api/axiosClient'

export default function OwnerDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchOwnerDashboard = async () => {
    try {
      setLoading(true)
      const res = await axiosClient.get('/owner/dashboard')
      console.log('Owner dashboard data:', res.data)
      setData(res.data)
      setError('')
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || 'Failed to load dashboard')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOwnerDashboard()
  }, [])

  return (
    <Container className="py-4">
      <motion.h2
        className="text-center mb-4 fw-semibold"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        Store Owner Dashboard
      </motion.h2>

      {loading && <div className="text-center py-5">Loading...</div>}

      {error && !loading && (
        <div className="text-center text-danger py-5">{error}</div>
      )}

      {data && (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-4 mb-4 card-glass">
              <h5 className="fw-semibold mb-3">Store Details</h5>
              <p><strong>Name:</strong> {data.store.name}</p>
              <p><strong>Email:</strong> {data.store.email}</p>
              <p><strong>Address:</strong> {data.store.address}</p>
              <p>
                <strong>Average Rating:</strong>{' '}
                {data.average_rating ? `${data.average_rating} / 5` : 'N/A'}
              </p>
              <p>
                <strong>Total Ratings:</strong>{' '}
                {data.total_ratings ?? 0}
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-3 card-glass">
              <h5 className="fw-semibold mb-3">Rated Users</h5>
              {data.rated_users && data.rated_users.length > 0 ? (
                <div className="table-responsive">
                  <Table hover>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>User Name</th>
                        <th>Email</th>
                        <th>Rating</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.rated_users.map((u, i) => (
                        <tr key={u.id}>
                          <td>{i + 1}</td>
                          <td>{u.name}</td>
                          <td>{u.email}</td>
                          <td>{u.rating_value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              ) : (
                <p className="text-muted text-center py-3">
                  No ratings submitted yet
                </p>
              )}
            </Card>
          </motion.div>
        </>
      )}
    </Container>
  )
}
