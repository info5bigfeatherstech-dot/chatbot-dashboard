import { Badge } from '@/components/ui/badge';

const STATUS_VARIANTS = {
  active: 'success',
  connected: 'success',
  enabled: 'success',
  success: 'success',
  completed: 'secondary',
  authenticated: 'secondary',
  owner: 'indigo',
  admin: 'secondary',
  guest: 'outline',
  inactive: 'outline',
  disabled: 'outline',
  warning: 'warning',
  failed: 'destructive',
  error: 'destructive',
};

export default function StatusBadge({ status }) {
  const normalized = String(status || '').toLowerCase();
  const variant = STATUS_VARIANTS[normalized] || 'secondary';

  return (
    <Badge variant={variant} className="font-normal">
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </Badge>
  );
}
