'use client'
import * as React from "react"

interface UltimateTickerProps {
  className?: string
  children?: React.ReactNode
}

export function UltimateTicker({ className, children }: UltimateTickerProps) {
  return (
    <div className={className}>
      {children || `UltimateTicker Component`}
    </div>
  )
}