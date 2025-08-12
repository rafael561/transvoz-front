import { LoginForm } from '@/components/forms/login-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login - TransVoz',
  description: 'Faça login na sua conta TransVoz',
};

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Bem-vindo de volta</h1>
        <p className="text-muted-foreground mt-2">
          Entre na sua conta para continuar
        </p>
      </div>
      
      <LoginForm />
    </div>
  );
}
