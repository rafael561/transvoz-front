'use client';

import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { Mic2 } from 'lucide-react';
import { useAuth } from '@/lib/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-muted/40 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold">
            <Mic2 className="h-8 w-8 text-primary" />
            TransVoz
          </Link>
          <p className="text-muted-foreground mt-2">
            Transcrição inteligente de áudio
          </p>
        </div>
        
        <Card className="p-6 shadow-lg">
          {children}
        </Card>
        
        <p className="text-center text-sm text-muted-foreground mt-6">
          Ao continuar, você concorda com nossos{' '}
          <Link href="/terms" className="text-primary hover:underline">
            Termos de Uso
          </Link>{' '}
          e{' '}
          <Link href="/privacy" className="text-primary hover:underline">
            Política de Privacidade
          </Link>
        </p>
      </div>
    </div>
  );
}
