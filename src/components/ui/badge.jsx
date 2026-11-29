import { cn } from '../../lib/utils'
const variants = { default: 'ui-badge-default', secondary: 'ui-badge-secondary', success: 'ui-badge-success', outline: 'ui-badge-outline' }
export function Badge({ className, variant = 'default', children, ...props }) { return <span className={cn('ui-badge', variants[variant] || variants.default, className)} {...props}>{children}</span> }
