import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Movies from './pages/Movies'
import Recommendation from './pages/Recommendation'
import Login from './pages/Login'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from './store/slices/authSlice'

export default function App() {
  const auth = useSelector(s => s.auth)
  const dispatch = useDispatch()

  return (
    <div className="container py-3">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light rounded mb-4">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Movie Reco</Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              {auth.accessToken && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/movies">Movies</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/recommendation">Recommendation</Link>
                  </li>
                </>
              )}
            </ul>
            <div className="d-flex">
              {auth.accessToken ? (
                <button 
                  className="btn btn-outline-danger btn-sm" 
                  onClick={() => dispatch(logout())}>
                  Logout
                </button>
              ) : (
                <Link className="btn btn-primary btn-sm" to="/login">Login</Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/movies" element={auth.accessToken ? <Movies /> : <Navigate to="/login" />} />
        <Route path="/recommendation" element={auth.accessToken ? <Recommendation /> : <Navigate to="/login" />} />
      </Routes>
    </div>
  )
}
