import { cn } from '../../lib/utils'
export function Progress({ className, value = 0, ...props }) {
  const safeValue = Math.min(100, Math.max(0, value))
  return <div className={cn('ui-progress', className)} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={safeValue} {...props}><div className="ui-progress-indicator" style={{ transform: 'translateX(-' + (100 - safeValue) + '%)' }} /></div>
}
