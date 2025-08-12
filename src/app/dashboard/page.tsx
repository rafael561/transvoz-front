'use client';

import { useAuth } from '@/lib/hooks/use-auth';
import { useTranscriptions } from '@/lib/hooks/use-transcriptions';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { 
  Upload, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Users,
  PlayCircle
} from 'lucide-react';
import { TranscriptionCard } from '@/components/transcriptions/transcription-card';
import { LoadingSpinner } from '@/components/common/loading-spinner';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: transcriptions, isLoading } = useTranscriptions({ limit: 5 });

  const stats = [
    {
      title: 'Total de Transcrições',
      value: transcriptions?.total || 0,
      icon: <FileText className="h-5 w-5" />,
      color: 'text-blue-600',
    },
    {
      title: 'Em Processamento',
      value: transcriptions?.data?.filter(t => t.status === 'PROCESSING').length || 0,
      icon: <Clock className="h-5 w-5" />,
      color: 'text-yellow-600',
    },
    {
      title: 'Concluídas',
      value: transcriptions?.data?.filter(t => t.status === 'COMPLETED').length || 0,
      icon: <CheckCircle className="h-5 w-5" />,
      color: 'text-green-600',
    },
    {
      title: 'Falhas',
      value: transcriptions?.data?.filter(t => t.status === 'FAILED').length || 0,
      icon: <AlertCircle className="h-5 w-5" />,
      color: 'text-red-600',
    },
  ];

  const recentActivity = transcriptions?.data?.slice(0, 3) || [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Olá, {user?.firstName}! 👋
        </h1>
        <p className="text-muted-foreground mt-2">
          Aqui está um resumo das suas transcrições
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Upload className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">Nova Transcrição</h3>
              <p className="text-sm text-muted-foreground">
                Faça upload de um novo áudio
              </p>
            </div>
            <Button asChild>
              <Link href="/upload">
                Upload
              </Link>
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-secondary/10 rounded-lg">
              <FileText className="h-6 w-6 text-secondary-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">Minhas Transcrições</h3>
              <p className="text-sm text-muted-foreground">
                Ver todas as transcrições
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/transcriptions">
                Ver Todas
              </Link>
            </Button>
          </div>
        </Card>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={stat.color}>
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Atividade Recente</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/transcriptions">
                  Ver todas
                </Link>
              </Button>
            </div>

            <div className="space-y-4">
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <LoadingSpinner />
                </div>
              ) : recentActivity.length > 0 ? (
                recentActivity.map((transcription) => (
                  <div key={transcription.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="p-2 bg-muted rounded">
                      <PlayCircle className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">
                        {transcription.audioId}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatDistanceToNow(new Date(transcription.createdAt), {
                          addSuffix: true,
                          locale: ptBR,
                        })}
                      </p>
                    </div>
                    <Badge variant={
                      transcription.status === 'COMPLETED' ? 'default' :
                      transcription.status === 'PROCESSING' ? 'secondary' :
                      transcription.status === 'FAILED' ? 'destructive' : 'outline'
                    }>
                      {transcription.status === 'COMPLETED' && 'Concluída'}
                      {transcription.status === 'PROCESSING' && 'Processando'}
                      {transcription.status === 'FAILED' && 'Falha'}
                      {transcription.status === 'PENDING' && 'Pendente'}
                    </Badge>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Nenhuma transcrição encontrada
                  </p>
                  <Button asChild className="mt-4">
                    <Link href="/upload">
                      Fazer Primeira Transcrição
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Tips & Help */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Dicas de Uso
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <p>Use áudios com qualidade alta para melhores resultados</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <p>Evite ruídos de fundo excessivos</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <p>Falantes devem ter pausas claras entre as falas</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Users className="h-5 w-5" />
              Suporte
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Precisa de ajuda? Entre em contato conosco
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Falar com Suporte
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
