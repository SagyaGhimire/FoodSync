
import { useState } from 'react'
import '../../App.css'

function App() {
  const [role, setRole] = useState('Restaurant')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    setMessage(
      'Login interface is ready. Authentication will be connected to the backend later.'
    )
  }

  return (
    <div className="login-page">

      {/* Header */}
      <header className="login-header">
        <div className="header-container">

          <a href="/" className="brand">
            <span className="brand-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.5 4.5C11 4.5 6 7.5 6 13C6 16.5 8.5 19 12 19C17 19 19.5 12 18.5 4.5Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.5 20C7 15.5 11 12 16 9"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            <span>FoodSync</span>
          </a>

          <a href="/" className="back-link">
            <span>←</span>
            Back to home
          </a>

        </div>
      </header>

      {/* Main Login Section */}
      <main className="login-main">

        <div className="login-wrapper">

          {/* Login Card */}
          <section className="login-card">

            <div className="login-heading">
              <h1>Sign in to FoodSync</h1>

              <p>
                Access your restaurant, recipient organisation,
                or platform admin workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Workspace Role */}
              <div className="form-group">

                <label className="field-label">
                  Select workspace role
                </label>

                <div className="role-selector">

                  {['Restaurant', 'Organisation', 'Admin'].map(
                    (item) => (
                      <button
                        key={item}
                        type="button"
                        className={`role-option ${
                          role === item ? 'active' : ''
                        }`}
                        onClick={() => {
                          setRole(item)
                          setMessage('')
                        }}
                      >
                        {item}
                      </button>
                    )
                  )}

                </div>
              </div>

              {/* Email */}
              <div className="form-group">

                <label htmlFor="email" className="field-label">
                  Work Email
                </label>

                <div className="input-wrapper">

                  <svg
                    className="input-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>

                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your work email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                </div>
              </div>

              {/* Password */}
              <div className="form-group">

                <div className="password-label-row">

                  <label htmlFor="password" className="field-label">
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-link"
                    onClick={() =>
                      setMessage(
                        'Password recovery will be implemented later.'
                      )
                    }
                  >
                    Forgot password?
                  </button>

                </div>

                <div className="input-wrapper">

                  <svg
                    className="input-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <rect x="5" y="10" width="14" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    <path d="M12 14v3" />
                  </svg>

                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                  >
                    {showPassword ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      >
                        <path d="M3 3l18 18" />
                        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                        <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2-2.2 2.9" />
                        <path d="M6.2 6.2C3.9 7.7 2.5 10 2 12c1 2.5 4.5 7 10 7 1.1 0 2.2-.2 3.2-.6" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      >
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>

                </div>
              </div>

              {/* Remember Me */}
              <div className="remember-row">

                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />

                <label htmlFor="remember">
                  Keep me signed in on this workstation
                </label>

              </div>

              {/* Login Button */}
              <button type="submit" className="login-button">
                Sign In to Workspace
                <span>→</span>
              </button>

              {/* Feedback Message */}
              {message && (
                <p className="form-message" role="status">
                  {message}
                </p>
              )}

            </form>

            {/* Registration */}
            <div className="registration-section">

              <p>
                New to FoodSync?{' '}
                <button
                  type="button"
                  className="text-link register-link"
                  onClick={() =>
                    setMessage(
                      'Restaurant and organisation registration will be implemented in a separate page.'
                    )
                  }
                >
                  Register as a Restaurant or Recipient Organisation
                </button>
              </p>

            </div>

          </section>

          {/* Registration Status */}
          <div className="approval-section">

            <p>
              Pending approval?{' '}
              <button
                type="button"
                className="text-link"
                onClick={() =>
                  setMessage(
                    'Registration status checking will be implemented later.'
                  )
                }
              >
                Check registration status
              </button>
            </p>

          </div>

        </div>

      </main>

    </div>
  )
}

export default App
