import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function AppNavbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <motion.div
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar expand="lg" className="navbar-custom" variant="dark">
        <Container>
          <Navbar.Brand
            onClick={() => (user ? navigate("/") : navigate("/login"))}
            style={{ fontWeight: "bold", cursor: "pointer" }}
          >
            Roxiller App
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              {!user ? (
                <>
                  <Button
                    variant="outline-light"
                    className="mx-2"
                    onClick={() => navigate("/login")}
                  >
                    Login
                  </Button>
                  <Button
                    className="btn-gradient"
                    onClick={() => navigate("/signup")}
                  >
                    Signup
                  </Button>
                </>
              ) : (
                <>
                  {/* Role-Based Links */}
                  {user.role === "admin" && (
                    <>
                      <Nav.Link
                        onClick={() => navigate("/admin-dashboard")}
                        className="text-light"
                      >
                        Admin Dashboard
                      </Nav.Link>
                      <Nav.Link
                        onClick={() => navigate("/admin/users")}
                        className="text-light"
                      >
                        Manage Users
                      </Nav.Link>
                      <Nav.Link
                        onClick={() => navigate("/admin/stores")}
                        className="text-light"
                      >
                        Manage Stores
                      </Nav.Link>
                    </>
                  )}
                  {user.role === "store_owner" && (
                    <Nav.Link
                      onClick={() => navigate("/owner-dashboard")}
                      className="text-light"
                    >
                      Owner Dashboard
                    </Nav.Link>
                  )}
                  <Nav.Link
                    onClick={() => navigate("/update-password")}
                    className="text-light"
                  >
                    Update Password
                  </Nav.Link>
                  <Button
                    variant="light"
                    className="ms-3"
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </motion.div>
  );
}
