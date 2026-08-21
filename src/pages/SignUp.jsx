import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Mail, Lock } from 'lucide-react'
import AuthLayout from '../components/AuthLayout.jsx'
import AuthInput from '../components/AuthInput.jsx'
import AuthButton from '../components/AuthButton.jsx'
import PageTransition from '../components/PageTransition.jsx'

export default function SignUp() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [agree, setAgree] = useState(false)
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
        eyebrow="GET STARTED - FOR FREE"
        title="Create your account"
        subtitle="Everything you need to run your online business."
        footer={
          <>
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-brand hover:text-brand-dark">
              Log in
            </Link>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <AuthInput
            label="Full name"
            type="text"
            name="name"
            icon={User}
            placeholder="Jerome Bell"
            value={form.name}
            onChange={handleChange}
          />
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
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
          />

          <label className="flex items-start gap-2 text-sm text-ink/60">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              required
              className="mt-0.5 h-4 w-4 rounded border-ink/20 text-brand accent-[#EF4123]"
            />
            I agree to the{' '}
            <a href="#terms" className="font-medium text-brand hover:text-brand-dark">
              Terms &amp; Conditions
            </a>
          </label>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
            <AuthButton loading={loading}>Create Account</AuthButton>
          </motion.div>
        </form>
      </AuthLayout>
    </PageTransition>
  )
}
