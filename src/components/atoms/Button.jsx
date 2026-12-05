export default function Button({
  children,
  onClick,
  type = 'button',
  className = '',
  pressed,
  disabled = false,
}) {
  return (
    <button
      type={type}
      className={`btn ${className}`}
      onClick={onClick}
      aria-pressed={pressed}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
