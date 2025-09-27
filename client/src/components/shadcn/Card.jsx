import React from 'react'

export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-card shadow-xl rounded-xl p-8 ${className}`}>
      {children}
    </div>
  )
}
