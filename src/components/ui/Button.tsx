import clsx from 'clsx'
import Link, { type LinkProps } from './Link'

type ButtonProps = Omit<LinkProps, 'variant'> & {
  variant?: 'primary' | 'secondary'
  size?: 'md' | 'lg'
  /** Imported SVG asset shown after the label. */
  trailingIcon?: string
}

const variants = {
  primary: 'bg-accent text-on-accent hover:bg-accent-strong',
  secondary: 'bg-surface text-ink border border-line-strong hover:border-ink',
}

const sizes = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base',
}

/** Navigational button (renders an anchor). */
export default function Button({
  variant = 'primary',
  size = 'md',
  trailingIcon,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <Link
      {...rest}
      className={clsx(
        'group inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-wide transition-colors duration-200',
        variants[variant],
        sizes[size],
        className,
      )}
    >
      <span>{children}</span>
      {trailingIcon && (
        <img
          src={trailingIcon}
          alt=""
          className="transition-transform duration-300 ease-calm group-hover:translate-x-0.5"
        />
      )}
    </Link>
  )
}
