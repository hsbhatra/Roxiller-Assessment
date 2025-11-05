import React, { useEffect, useState } from 'react'
import { Container, Row, Form, InputGroup } from 'react-bootstrap'
import { motion } from 'framer-motion'
import axiosClient from '../api/axiosClient'
import StoreCard from '../components/StoreCard'

export default function Stores() {
  const [stores, setStores] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchStores = async () => {
    try {
      setLoading(true)
      const res = await axiosClient.get('/stores', { params: { search } })
      setStores(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStores()
  }, []) // fetch once on mount

  const handleSearch = (e) => {
    e.preventDefault()
    fetchStores()
  }

  return (
    <Container className="py-4">
      <motion.h2
        className="text-center mb-4 fw-semibold"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        Browse Stores
      </motion.h2>

      {/* <Form onSubmit={handleSearch} className="mb-4 d-flex justify-content-center">
        <InputGroup style={{ maxWidth: '500px' }}>
          <Form.Control
            placeholder="Search by name or address"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn btn-gradient">Search</button>
        </InputGroup>
      </Form> */}

      {loading ? (
        <div className="text-center py-5">Loading stores...</div>
      ) : (
        <Row>
          {stores.length > 0 ? (
            stores.map((store) => (
              <StoreCard key={store.id} store={store} refresh={fetchStores} />
            ))
          ) : (
            <div className="text-center text-muted py-5">No stores found</div>
          )}
        </Row>
      )}
    </Container>
  )
}
