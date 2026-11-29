import { cn } from '../../lib/utils'
const variants = { default: 'ui-button ui-button-default', secondary: 'ui-button ui-button-secondary', outline: 'ui-button ui-button-outline', ghost: 'ui-button ui-button-ghost', destructive: 'ui-button ui-button-destructive' }
const sizes = { default: 'ui-button-md', sm: 'ui-button-sm', lg: 'ui-button-lg', icon: 'ui-button-icon' }
export function Button({ className, variant = 'default', size = 'default', type = 'button', children, ...props }) {
  return <button className={cn(variants[variant] || variants.default, sizes[size] || sizes.default, className)} type={type} {...props}>{children}</button>
}
