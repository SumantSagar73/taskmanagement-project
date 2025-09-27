import React from 'react'

export default function Logo({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
    >
      {/* Circle base */}
      <circle cx="32" cy="32" r="30" stroke="#4F46E5" strokeWidth="4" />

      {/* Checkmark */}
      <path
        d="M20 34 L28 42 L44 26"
        stroke="#4F46E5"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Small accent circle */}
      <circle cx="50" cy="14" r="4" fill="#8B5CF6" />
    </svg>
  )
}
