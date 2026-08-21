import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import AuthLayout from '../components/AuthLayout.jsx'
import AuthInput from '../components/AuthInput.jsx'
import AuthButton from '../components/AuthButton.jsx'
import PageTransition from '../components/PageTransition.jsx'

export default function ResetPassword() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ password: '', confirm: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }
    setError('')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/login')
    }, 900)
  }

  return (
    <PageTransition>
      <AuthLayout
        eyebrow="RESET PASSWORD"
        title="Set a new password"
        subtitle="Your new password must be different from previously used passwords."
        footer={
          <>
            Remembered your password?{' '}
            <Link to="/login" className="font-medium text-brand hover:text-brand-dark">
              Log in
            </Link>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <AuthInput
            label="New password"
            type="password"
            name="password"
            icon={Lock}
            placeholder="Enter new password"
            value={form.password}
            onChange={handleChange}
          />
          <AuthInput
            label="Confirm new password"
            type="password"
            name="confirm"
            icon={Lock}
            placeholder="Re-enter new password"
            value={form.confirm}
            onChange={handleChange}
          />

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-red-500"
            >
              {error}
            </motion.p>
          )}

          <AuthButton loading={loading}>Reset Password</AuthButton>
        </form>
      </AuthLayout>
    </PageTransition>
  )
}
