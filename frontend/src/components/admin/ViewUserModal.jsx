import React from 'react'
import { Modal, Button, Table } from 'react-bootstrap'

export default function ViewUserModal({ show, onHide, data }) {
  // data expected: { user: {...}, store: {...} } or just { user: {...} }
  if (!data) return null

  const { user, store } = data

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>User Details</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Table bordered>
          <tbody>
            <tr>
              <th style={{ width: 180 }}>Name</th>
              <td>{user.name}</td>
            </tr>
            <tr>
              <th>Email</th>
              <td>{user.email}</td>
            </tr>
            <tr>
              <th>Address</th>
              <td>{user.address || '-'}</td>
            </tr>
            <tr>
              <th>Role</th>
              <td>{user.role}</td>
            </tr>
          </tbody>
        </Table>

        {user.role === 'store_owner' && (
          <>
            <h6 className="mt-3">Store Details</h6>
            {store ? (
              <Table bordered>
                <tbody>
                  <tr>
                    <th>Name</th>
                    <td>{store.name}</td>
                  </tr>
                  <tr>
                    <th>Email</th>
                    <td>{store.email}</td>
                  </tr>
                  <tr>
                    <th>Address</th>
                    <td>{store.address}</td>
                  </tr>
                  <tr>
                    <th>Avg Rating</th>
                    <td>{store.average_rating ?? 'N/A'}</td>
                  </tr>
                </tbody>
              </Table>
            ) : (
              <div className="text-muted">This user does not have a store assigned.</div>
            )}
          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  )
}