/**
 * Card Component - Reusable container
 */

export default function Card({
  children,
  className = '',
  bordered = true,
  hover = false,
  padding = 'md',
  ...props
}) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };
  
  return (
    <div
      className={`
        rounded-lg
        ${bordered ? 'border border-cyan-200' : 'border-0'}
        ${hover ? 'hover:shadow-lg transition-shadow' : ''}
        ${paddingClasses[padding]}
        ${className}
      `}
      style={{
        background: 'var(--bg-primary)',
        borderColor: 'var(--border)',
      }}
      {...props}
    >
      {children}
    </div>
  );
}
