import { LoginForm } from '@/components/auth/login-form';
import { Leaf } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
            <Link href="/home" className="flex items-center gap-2 mb-4">
                <Leaf className="w-8 h-8 text-primary" />
            </Link>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome Back</h1>
          <p className="text-muted-foreground">Log in to access your dashboard and manage your farm.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
