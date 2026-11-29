import { cn } from '../../lib/utils'
export function Input({ className, type = 'text', ...props }) { return <input className={cn('ui-input', className)} type={type} {...props} /> }
