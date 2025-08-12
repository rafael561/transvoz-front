import { RegisterForm } from '@/components/forms/register-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Criar Conta - TransVoz',
  description: 'Crie sua conta TransVoz gratuitamente',
};

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Criar Conta</h1>
        <p className="text-muted-foreground mt-2">
          Comece a transcrever seus áudios hoje
        </p>
      </div>
      
      <RegisterForm />
    </div>
  );
}
