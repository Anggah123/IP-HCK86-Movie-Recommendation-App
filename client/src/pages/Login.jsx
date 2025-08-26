import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { googleLogin } from '../store/slices/authSlice'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const auth = useSelector((s) => s.auth)

  useEffect(() => {
    /* global google */
    if (window.google) {
      google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: (resp) => {
          dispatch(googleLogin(resp.credential)).then(() => navigate('/movies'))
        },
      })
      google.accounts.id.renderButton(document.getElementById('gbtn'), {
        theme: 'outline',
        size: 'large',
        width: '100%',
      })
    }
  }, [])

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div
        className="card shadow-lg border-0 p-4 text-center"
        style={{ maxWidth: '420px', width: '100%' }}
      >
        <div className="card-body">
          <h2 className="fw-bold text-primary mb-3">أهلا وسهلا</h2>
          <p className="text-muted mb-4">
            Login untuk mulai mencari film favoritmu 🎬
          </p>

          {/* Google Button */}
          <div id="gbtn" className="d-flex justify-content-center mb-3"></div>

          {/* Status */}
          {auth.accessToken && (
            <div className="alert alert-success py-2 mb-0">
              ✅ Logged in successfully!
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
