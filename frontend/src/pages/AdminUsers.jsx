import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  Row,
  Col,
  Form,
  InputGroup,
  Button,
  Table,
  Pagination,
} from "react-bootstrap";
import axiosClient from "../api/axiosClient";
import AddUserModal from "../components/admin/AddUserModal";
import ViewUserModal from "../components/admin/ViewUserModal";
import { motion } from "framer-motion";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("ASC");
  const [loading, setLoading] = useState(false);

  const [showAdd, setShowAdd] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewData, setViewData] = useState(null);
  const [showView, setShowView] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axiosClient.get("/admin/users", {
        params: { search, role, sortBy, order, page, limit },
      });
      setUsers(res.data.users);
      setTotal(res.data.total);
    } catch (err) {
      console.error("Failed to fetch users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchUsers();
    }, 400); // slight debounce to prevent too many requests while typing

    return () => clearTimeout(delayDebounce);
    // fetch whenever any filter/search/sort changes
  }, [page, limit, sortBy, order, role, search]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchUsers();
  };

  const openView = async (id) => {
    setLoading(true);
    try {
      const res = await axiosClient.get(`/admin/users/${id}`);
      setViewData(res.data);
      setShowView(true);
    } catch (err) {
      console.error("Failed to load user details", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCreated = (newUser) => {
    // after creating a user, refresh list
    setPage(1);
    fetchUsers();
  };

  // build pagination items
  const pages = Math.ceil(total / limit) || 1;
  const paginationItems = [];
  for (let i = 1; i <= pages; i++) {
    paginationItems.push(
      <Pagination.Item key={i} active={i === page} onClick={() => setPage(i)}>
        {i}
      </Pagination.Item>
    );
  }

  return (
    <Container className="py-4">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Row className="mb-3 align-items-center">
          <Col>
            <h3>Manage Users</h3>
          </Col>
          <Col className="text-end">
            <Button className="btn-gradient" onClick={() => setShowAdd(true)}>
              Add User
            </Button>
          </Col>
        </Row>

        <Card className="p-3 card-glass mb-3">
          <Form onSubmit={handleSearch}>
            <Row className="gy-2">
              <Col md={4}>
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

              <Col md={3}>
                <Form.Select
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="">All roles</option>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="store_owner">Store Owner</option>
                </Form.Select>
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

              <Col md={1}>
                <Form.Select
                  value={limit}
                  onChange={(e) => {
                    setLimit(Number(e.target.value));
                    setPage(1);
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
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {!loading && users.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center text-muted">
                      No users found
                    </td>
                  </tr>
                )}

                {users.map((u, i) => (
                  <tr key={u.id}>
                    <td>{(page - 1) * limit + i + 1}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.address}</td>
                    <td>{u.role}</td>
                    <td>
                      <Button
                        size="sm"
                        variant="outline-primary"
                        onClick={() => openView(u.id)}
                      >
                        View
                      </Button>
                    </td>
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

      {/* Modals */}
      <AddUserModal
        show={showAdd}
        onHide={() => setShowAdd(false)}
        onCreated={handleAddCreated}
      />
      <ViewUserModal
        show={showView}
        onHide={() => setShowView(false)}
        data={viewData}
      />
    </Container>
  );
}
