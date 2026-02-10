import { Link } from 'react-router'
import clsx from 'clsx'

const variantStyles = {
  primary:
    'bg-accent font-semibold text-accent-foreground shadow-sm hover:bg-accent/90 active:bg-accent/80',
  secondary:
    'bg-surface font-medium text-foreground ring-1 ring-border hover:bg-surface-muted active:bg-surface',
}

type ButtonProps = {
  variant?: keyof typeof variantStyles
} & (
  | (React.ComponentPropsWithoutRef<'button'> & { to?: undefined })
  | React.ComponentPropsWithoutRef<typeof Link>
)

export function Button({
  variant = 'primary',
  className,
  ...props
}: ButtonProps) {
  className = clsx(
    'inline-flex items-center gap-2 justify-center rounded-full px-5 py-2.5 text-sm uppercase tracking-[0.2em] outline-none transition focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background active:transition-none',
    variantStyles[variant],
    className,
  )

  return typeof props.to === 'undefined' ? (
    <button className={className} {...props} />
  ) : (
    <Link className={className} {...props} />
  )
}
