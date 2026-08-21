import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

export default function AuthButton({ children, loading = false, type = 'submit', onClick }) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      disabled={loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 text-sm font-medium text-white shadow-md shadow-brand/25 transition-colors hover:bg-brand-dark disabled:opacity-70"
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </motion.button>
  )
}
