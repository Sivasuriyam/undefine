import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function AuthInput({
  label,
  type = 'text',
  icon: Icon,
  placeholder,
  value,
  onChange,
  name,
  required = true,
}) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-ink/80">{label}</span>
      <span className="relative flex items-center">
        {Icon && (
          <Icon size={18} className="pointer-events-none absolute left-4 text-ink/35" />
        )}
        <input
          type={inputType}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`w-full rounded-xl border border-ink/10 bg-[#faf9f8] py-3.5 text-[15px] text-ink placeholder:text-ink/35 outline-none transition-all focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10 ${
            Icon ? 'pl-11' : 'pl-4'
          } ${isPassword ? 'pr-11' : 'pr-4'}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-4 text-ink/35 transition-colors hover:text-ink/60"
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </span>
    </label>
  )
}
