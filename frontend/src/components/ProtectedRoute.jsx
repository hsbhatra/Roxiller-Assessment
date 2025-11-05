import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user } = useSelector((state) => state.auth)

  // If not logged in → redirect to login
  if (!user) return <Navigate to="/login" />

  // If role restriction exists and user isn't in it → redirect home
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />
  }

  // Else render the page
  return children
}
