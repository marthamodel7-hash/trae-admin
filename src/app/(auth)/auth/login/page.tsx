import { Suspense } from 'react';
import { PortalLoginForm } from '../../_components/portal-login-form';
import { Skeleton } from '@/components/ui/primitives';

export const metadata = { title: 'Sign in' };

async function Inner({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return <PortalLoginForm next={next} />;
}

export default function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl uppercase tracking-tight text-white">Admin sign in.</h1>
        <p className="mt-1.5 text-sm text-white/60">Platform operators only. Vendors and customers sign in on their own portals.</p>
      </div>
      <Suspense fallback={<Skeleton className="h-64 w-full" />}>
        <Inner searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
