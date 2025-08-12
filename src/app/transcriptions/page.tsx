'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTranscriptions } from '@/lib/hooks/use-transcriptions';
import { TranscriptionList } from '@/components/transcriptions/transcription-list';
import { SearchFilters } from '@/components/transcriptions/search-filters';
import { LoadingSpinner } from '@/components/common/loading-spinner';
import { Pagination } from '@/components/common/pagination';
import { 
  Search, 
  Filter, 
  Upload, 
  FileText,
  Calendar,
  Clock
} from 'lucide-react';
import Link from 'next/link';

interface Filters {
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
}

export default function TranscriptionsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Filters>({});
  const [showFilters, setShowFilters] = useState(false);

  const { data, isLoading, error } = useTranscriptions({ 
    page: currentPage - 1,
    limit: 10,
    ...filters
  });

  const handleFilterChange = (newFilters: Filters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({});
    setCurrentPage(1);
  };

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Minhas Transcrições</h1>
          <p className="text-muted-foreground">
            Gerencie e visualize todas as suas transcrições
          </p>
        </div>
        <Button asChild>
          <Link href="/upload">
            <Upload className="h-4 w-4 mr-2" />
            Nova Transcrição
          </Link>
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar transcrições..."
              value={filters.search || ''}
              onChange={(e) => handleFilterChange({ ...filters, search: e.target.value })}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="relative"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filtros
              {activeFiltersCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs"
                >
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Limpar
              </Button>
            )}
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t">
            <SearchFilters 
              filters={filters}
              onFiltersChange={handleFilterChange}
            />
          </div>
        )}
      </Card>

      {/* Results */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <Card className="p-8 text-center">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Erro ao carregar transcrições</h3>
          <p className="text-muted-foreground mb-4">
            Ocorreu um erro ao buscar suas transcrições
          </p>
          <Button onClick={() => window.location.reload()}>
            Tentar Novamente
          </Button>
        </Card>
      ) : data?.data?.length === 0 ? (
        <Card className="p-8 text-center">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">
            {activeFiltersCount > 0 ? 'Nenhum resultado encontrado' : 'Nenhuma transcrição ainda'}
          </h3>
          <p className="text-muted-foreground mb-4">
            {activeFiltersCount > 0 
              ? 'Tente ajustar os filtros para encontrar suas transcrições'
              : 'Comece fazendo upload do seu primeiro arquivo de áudio'
            }
          </p>
          {activeFiltersCount > 0 ? (
            <Button onClick={clearFilters}>
              Limpar Filtros
            </Button>
          ) : (
            <Button asChild>
              <Link href="/upload">
                <Upload className="h-4 w-4 mr-2" />
                Fazer Upload
              </Link>
            </Button>
          )}
        </Card>
      ) : (
        <>
          {/* Summary */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <FileText className="h-4 w-4" />
              {data?.total || 0} transcrições
            </span>
            {filters.search && (
              <span>
                Resultados para "{filters.search}"
              </span>
            )}
          </div>

          {/* List */}
          <TranscriptionList transcriptions={data?.data || []} />

          {/* Pagination */}
          {data && data.totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={data.totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}
    </div>
  );
}
