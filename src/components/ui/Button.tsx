import Link from 'next/link'
import { type ReactNode } from 'react'

type ButtonVariant = 'solid' | 'solid-light' | 'ghost' | 'outline-soft' | 'outline'

interface ButtonProps {
  variant?: ButtonVariant
  href?: string
  children: ReactNode
  className?: string
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  solid: 'btn-solid',
  'solid-light': 'btn-solid-light',
  ghost: 'btn-ghost',
  'outline-soft': 'btn-outline-soft',
  outline: 'btn-outline',
}

export function Button({ variant = 'solid', href, children, className = '' }: ButtonProps) {
  const classes = `btn-base ${VARIANT_CLASSES[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return <button className={classes}>{children}</button>
}
