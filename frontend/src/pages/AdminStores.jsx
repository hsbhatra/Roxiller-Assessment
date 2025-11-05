import React, { useEffect, useState } from 'react'
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  InputGroup,
  Button,
  Table,
  Pagination
} from 'react-bootstrap'
import axiosClient from '../api/axiosClient'
import AddStoreModal from '../components/admin/AddStoreModal'
import { motion } from 'framer-motion'

export default function AdminStores() {
  const [stores, setStores] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [order, setOrder] = useState('ASC')
  const [loading, setLoading] = useState(false)

  const [showAdd, setShowAdd] = useState(false)

  const fetchStores = async () => {
    setLoading(true)
    try {
      const res = await axiosClient.get('/admin/stores', {
        params: { search, sortBy, order, page, limit }
      })
      setStores(res.data.stores)
      setTotal(res.data.total)
    } catch (err) {
      console.error('Failed to load stores', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStores()
    // eslint-disable-next-line
  }, [page, limit, sortBy, order])

  const handleSearch = (e) => {
    e.preventDefault()
    setPage(1)
    fetchStores()
  }

  const handleAdded = () => {
    setPage(1)
    fetchStores()
  }

  const pages = Math.ceil(total / limit) || 1
  const paginationItems = []
  for (let i = 1; i <= pages; i++) {
    paginationItems.push(
      <Pagination.Item key={i} active={i === page} onClick={() => setPage(i)}>
        {i}
      </Pagination.Item>
    )
  }

  return (
    <Container className="py-4">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Row className="mb-3 align-items-center">
          <Col>
            <h3>Manage Stores</h3>
          </Col>
          <Col className="text-end">
            <Button className="btn-gradient" onClick={() => setShowAdd(true)}>
              Add Store
            </Button>
          </Col>
        </Row>

        <Card className="p-3 card-glass mb-3">
          <Form onSubmit={handleSearch}>
            <Row className="gy-2">
              <Col md={6}>
                <InputGroup>
                  <Form.Control
                    placeholder="Search name/email/address"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <Button type="submit" className="btn-gradient">
                    Search
                  </Button>
                </InputGroup>
              </Col>
              <Col md={2}>
                <Form.Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="name">Sort: Name</option>
                  <option value="email">Sort: Email</option>
                </Form.Select>
              </Col>
              <Col md={2}>
                <Form.Select
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                >
                  <option value="ASC">Asc</option>
                  <option value="DESC">Desc</option>
                </Form.Select>
              </Col>
              <Col md={2}>
                <Form.Select
                  value={limit}
                  onChange={(e) => {
                    setLimit(Number(e.target.value))
                    setPage(1)
                  }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </Form.Select>
              </Col>
            </Row>
          </Form>
        </Card>

        <Card className="p-3 card-glass">
          <div className="table-responsive">
            <Table hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Address</th>
                  <th>Avg Rating</th>
                </tr>
              </thead>
              <tbody>
                {!loading && stores.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center text-muted">
                      No stores found
                    </td>
                  </tr>
                )}

                {stores.map((s, i) => (
                  <tr key={s.id}>
                    <td>{(page - 1) * limit + i + 1}</td>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.address}</td>
                    <td>{s.average_rating ?? 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="text-muted">Total: {total}</div>
            <Pagination>{paginationItems}</Pagination>
          </div>
        </Card>
      </motion.div>

      <AddStoreModal
        show={showAdd}
        onHide={() => setShowAdd(false)}
        onCreated={handleAdded}
      />
    </Container>
  )
}