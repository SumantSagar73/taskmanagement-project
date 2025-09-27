import React from 'react'

export default function Input({ label, className = '', icon, ...props }) {
  return (
    <label className={`flex flex-col text-sm ${className}`}>
      {label && <span className="mb-1 text-muted">{label}</span>}
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted">
            {icon}
          </div>
        )}
        <input
          className={`w-full ${icon ? 'pl-10' : 'pl-3'} py-2 rounded-md border bg-transparent focus:outline-none focus:ring-2 focus:ring-primary/30`}
          {...props}
        />
      </div>
    </label>
  )
}
