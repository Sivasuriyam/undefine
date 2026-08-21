import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, CheckCircle2 } from 'lucide-react'
import AuthLayout from '../components/AuthLayout.jsx'
import AuthInput from '../components/AuthInput.jsx'
import AuthButton from '../components/AuthButton.jsx'
import PageTransition from '../components/PageTransition.jsx'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 900)
  }

  return (
    <PageTransition>
      <AuthLayout
        eyebrow="RESET PASSWORD"
        title="Forgot your password?"
        subtitle="No worries. Enter your email and we'll send you a link to reset it."
        footer={
          <>
            Remembered your password?{' '}
            <Link to="/login" className="font-medium text-brand hover:text-brand-dark">
              Log in
            </Link>
          </>
        }
      >
        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              <AuthInput
                label="Email address"
                type="email"
                name="email"
                icon={Mail}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <AuthButton loading={loading}>Send Reset Link</AuthButton>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-4 py-4 text-center"
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 14 }}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100"
              >
                <CheckCircle2 size={28} className="text-emerald-500" />
              </motion.span>
              <p className="text-[15px] text-ink/70">
                We&rsquo;ve sent a password reset link to <span className="font-medium text-ink">{email}</span>.
              </p>
              <button
                onClick={() => navigate('/reset-password')}
                className="mt-2 text-sm font-medium text-brand hover:text-brand-dark"
              >
                Continue to reset password
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </AuthLayout>
    </PageTransition>
  )
}
