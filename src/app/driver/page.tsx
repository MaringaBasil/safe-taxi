import { DriverDashboard } from '@/features/driver';
import { AuthGuard } from '@/components';

export default function DriverPage() {
  return (
    <AuthGuard requiredRole="driver">
      <DriverDashboard />
    </AuthGuard>
  );
}

