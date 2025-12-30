import { ParentDashboard } from '@/features/parent';
import { AuthGuard } from '@/components';

export default function ParentPage() {
  return (
    <AuthGuard requiredRole="parent">
      <ParentDashboard />
    </AuthGuard>
  );
}

