import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock } from 'lucide-react'
import AuthLayout from '../components/AuthLayout.jsx'
import AuthInput from '../components/AuthInput.jsx'
import AuthButton from '../components/AuthButton.jsx'
import PageTransition from '../components/PageTransition.jsx'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/')
    }, 900)
  }

  return (
    <PageTransition>
      <AuthLayout
        eyebrow="WELCOME BACK"
        title="Log in to your account"
        subtitle="Enter your details below to continue building your business."
        footer={
          <>
            Don&rsquo;t have an account?{' '}
            <Link to="/signup" className="font-medium text-brand hover:text-brand-dark">
              Sign up
            </Link>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <AuthInput
            label="Email address"
            type="email"
            name="email"
            icon={Mail}
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
          />
          <AuthInput
            label="Password"
            type="password"
            name="password"
            icon={Lock}
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
          />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-ink/60">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-ink/20 text-brand accent-[#EF4123]"
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="font-medium text-brand hover:text-brand-dark">
              Forgot password?
            </Link>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
            <AuthButton loading={loading}>Log In</AuthButton>
          </motion.div>
        </form>
      </AuthLayout>
    </PageTransition>
  )
}
