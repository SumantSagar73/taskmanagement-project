import React from 'react'

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition'
  const variants = {
    primary: 'bg-primary text-white hover:opacity-95',
    ghost: 'bg-transparent text-text hover:bg-primary/5',
    destructive: 'bg-red-600 text-white hover:opacity-95'
  }
  const v = variants[variant] || variants.primary
  return (
    <button className={`${base} ${v} ${className}`} {...props}>
      {children}
    </button>
  )
}
