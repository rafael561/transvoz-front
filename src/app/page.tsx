'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { 
  Mic, 
  Users, 
  FileText, 
  Zap, 
  Shield, 
  Globe,
  ArrowRight,
  Play,
  Download,
  Clock
} from 'lucide-react';
import { Header } from '@/components/layout/header';

export default function LandingPage() {
  const features = [
    {
      icon: <Mic className="h-8 w-8" />,
      title: 'Upload Fácil',
      description: 'Arraste e solte seus arquivos de áudio ou selecione do seu dispositivo. Suporta múltiplos formatos.',
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Separação de Falantes',
      description: 'Identifica automaticamente até 6 falantes diferentes e separa suas falas na transcrição.',
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: 'Transcrição Precisa',
      description: 'Tecnologia de IA avançada para transcrições com alta precisão e identificação de contexto.',
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Processamento Rápido',
      description: 'Transcreve áudios de até 4 horas em minutos, com atualizações em tempo real do progresso.',
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Segurança Total',
      description: 'Seus arquivos são criptografados e protegidos com as melhores práticas de segurança.',
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Multi-formato',
      description: 'Exporte suas transcrições em diversos formatos: TXT, SRT, JSON e muito mais.',
    },
  ];

  const stats = [
    { number: '99%', label: 'Precisão na Transcrição' },
    { number: '< 5min', label: 'Tempo Médio de Processamento' },
    { number: '4h', label: 'Máximo de Áudio Suportado' },
    { number: '6', label: 'Falantes Identificados' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground mb-6">
              Transcreva áudios com
              <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent"> IA avançada</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Transforme seus áudios em texto com separação automática de falantes, 
              alta precisão e processamento ultrarrápido. Ideal para reuniões, 
              entrevistas, podcasts e muito mais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8">
                <Link href="/auth/register">
                  Começar Gratuitamente
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8">
                <Play className="mr-2 h-5 w-5" />
                Ver Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Recursos Poderosos
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tudo que você precisa para transcrever áudios profissionalmente
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="text-primary mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-muted/30 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Como Funciona
            </h2>
            <p className="text-xl text-muted-foreground">
              Três passos simples para transcrever seus áudios
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Upload do Áudio</h3>
              <p className="text-muted-foreground">
                Faça upload do seu arquivo de áudio de até 4 horas
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Processamento IA</h3>
              <p className="text-muted-foreground">
                Nossa IA processa e separa os falantes automaticamente
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Transcrição Pronta</h3>
              <p className="text-muted-foreground">
                Receba a transcrição completa com separação de falantes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Pronto para começar?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Junte-se a milhares de usuários que já transformaram seus áudios em texto
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/auth/register">
                Criar Conta Grátis
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8">
              <Link href="/auth/login">
                <Clock className="mr-2 h-5 w-5" />
                Já tenho conta
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2024 TransVoz. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
