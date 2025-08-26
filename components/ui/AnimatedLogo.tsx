'use client'

import * as React from "react"

interface AnimatedLogoProps {
  text?: string
  fontSize?: string
  fontFamily?: string
  fontWeight?: string
  color1?: string
  color2?: string
  color3?: string
  color4?: string
  className?: string
}

// Helper function to get proper font family values
const getFontFamilyValue = (fontFamily: string) => {
  const fontMap: Record<string, string> = {
    'Inter': '"Inter", sans-serif',
    'Roboto': '"Roboto", sans-serif',
    'Open Sans': '"Open Sans", sans-serif',
    'Playfair Display': '"Playfair Display", serif',
    'Source Code Pro': '"Source Code Pro", monospace'
  }
  return fontMap[fontFamily] || fontFamily
}

const AnimatedLogo = ({
  text = "Animated Logo",
  fontSize = "2rem",
  fontFamily = "Inter",
  fontWeight = "700",
  color1 = "#ff6b6b",
  color2 = "#4ecdc4",
  color3 = "#45b7d1",
  color4 = "#96ceb4",
  className = ""
}: AnimatedLogoProps) => {
  const style = {
    fontSize,
    fontFamily: getFontFamilyValue(fontFamily),
    fontWeight,
    background: `linear-gradient(-45deg, ${color1}, ${color2}, ${color3}, ${color4})`,
    backgroundSize: '400% 400%',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    display: 'inline-block'
  }

  return (
    <span
      className={`animate-gradient-x ${className}`}
      style={style}
    >
      {text}
    </span>
  )
}

export default AnimatedLogo