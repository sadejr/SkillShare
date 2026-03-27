import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { register, reset } from '../features/auth/authSlice'
import Spinner from '../components/Spinner'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function passwordChecks(pw) {
  return {
    length: pw.length >= 8,
    uppercase: /[A-Z]/.test(pw),
    number: /[0-9]/.test(pw),
    special: /[^A-Za-z0-9]/.test(pw),
  }
}

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password2: '',
  })
  const [honeypot, setHoneypot] = useState('')
  const [nameTouched, setNameTouched] = useState(false)
  const [emailTouched, setEmailTouched] = useState(false)
  const [passwordTouched, setPasswordTouched] = useState(false)

  const { name, email, password, password2 } = formData
  const nameValid = name.trim().length >= 4
  const checks = passwordChecks(password)
  const allChecksPassed = Object.values(checks).every(Boolean)
  const emailValid = emailRegex.test(email)
  const passwordsMatch = password === password2

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  )

  useEffect(() => {
    if (isError) toast.error(message)
    if (isSuccess || user) navigate('/dashboard')
    dispatch(reset())
  }, [user, isError, isSuccess, message, navigate, dispatch])

  const onChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setNameTouched(true)
    setEmailTouched(true)
    setPasswordTouched(true)

    if (honeypot) return
    if (!nameValid) return toast.error('Name must be at least 4 characters')
    if (!emailValid) return toast.error('Please enter a valid email address')
    if (!allChecksPassed) return toast.error('Password does not meet requirements')
    if (!passwordsMatch) return toast.error('Passwords do not match')

    dispatch(register({ name, email, password }))
  }

  if (isLoading) return <Spinner />

  return (
    <div className="form-card">
      <h1>Create Account</h1>
      <form onSubmit={onSubmit}>

        {/* Honeypot — hidden from real users, bots fill it in */}
        <div style={{ display: 'none' }} aria-hidden="true">
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex="-1"
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={onChange}
            onBlur={() => setNameTouched(true)}
            placeholder="Enter your name"
            className={nameTouched && !nameValid ? 'input-error' : ''}
          />
          {nameTouched && !nameValid && (
            <span className="field-error">Name must be at least 4 characters</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            name="email"
            value={email}
            onChange={onChange}
            onBlur={() => setEmailTouched(true)}
            placeholder="Enter your email"
            className={emailTouched && !emailValid ? 'input-error' : ''}
          />
          {emailTouched && !emailValid && (
            <span className="field-error">Enter a valid email address</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={onChange}
            onFocus={() => setPasswordTouched(true)}
            placeholder="Enter your password"
          />
          {passwordTouched && (
            <ul className="password-checklist">
              <li className={checks.length ? 'check-pass' : 'check-fail'}>
                {checks.length ? '✓' : '✗'} At least 8 characters
              </li>
              <li className={checks.uppercase ? 'check-pass' : 'check-fail'}>
                {checks.uppercase ? '✓' : '✗'} At least one uppercase letter
              </li>
              <li className={checks.number ? 'check-pass' : 'check-fail'}>
                {checks.number ? '✓' : '✗'} At least one number
              </li>
              <li className={checks.special ? 'check-pass' : 'check-fail'}>
                {checks.special ? '✓' : '✗'} At least one special character
              </li>
            </ul>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password2">Confirm Password</label>
          <input
            type="password"
            id="password2"
            name="password2"
            value={password2}
            onChange={onChange}
            placeholder="Confirm your password"
            className={password2 && !passwordsMatch ? 'input-error' : ''}
          />
          {password2 && !passwordsMatch && (
            <span className="field-error">Passwords do not match</span>
          )}
          {password2 && passwordsMatch && (
            <span className="field-success">Passwords match</span>
          )}
        </div>

        <button type="submit" className="btn btn-primary">Register</button>
      </form>
    </div>
  )
}

export default Register
