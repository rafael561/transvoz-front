'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Calendar, X } from 'lucide-react';
import { TranscriptionFilters } from '@/lib/api/transcriptions';

interface SearchFiltersProps {
  filters: TranscriptionFilters;
  onFiltersChange: (filters: TranscriptionFilters) => void;
}

const statusOptions = [
  { value: '', label: 'Todos os status' },
  { value: 'PENDING', label: 'Pendente' },
  { value: 'PROCESSING', label: 'Processando' },
  { value: 'COMPLETED', label: 'Concluída' },
  { value: 'FAILED', label: 'Falha' },
  { value: 'CANCELLED', label: 'Cancelada' },
];

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const [localFilters, setLocalFilters] = useState<TranscriptionFilters>(filters);

  useEffect(() => {
    const timer = setTimeout(() => {
      onFiltersChange(localFilters);
    }, 500);

    return () => clearTimeout(timer);
  }, [localFilters, onFiltersChange]);

  const updateFilter = (key: keyof TranscriptionFilters, value: string) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: value || undefined,
    }));
  };

  const clearFilter = (key: keyof TranscriptionFilters) => {
    setLocalFilters(prev => {
      const newFilters = { ...prev };
      delete newFilters[key];
      return newFilters;
    });
  };

  const clearAllFilters = () => {
    setLocalFilters({});
  };

  const activeFilters = Object.entries(localFilters).filter(([_, value]) => value !== undefined && value !== '');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Status Filter */}
        <div>
          <label className="block text-sm font-medium mb-2">Status</label>
          <select
            value={localFilters.status || ''}
            onChange={(e) => updateFilter('status', e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Date From */}
        <div>
          <label className="block text-sm font-medium mb-2">Data Inicial</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="date"
              value={localFilters.dateFrom || ''}
              onChange={(e) => updateFilter('dateFrom', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Date To */}
        <div>
          <label className="block text-sm font-medium mb-2">Data Final</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="date"
              value={localFilters.dateTo || ''}
              onChange={(e) => updateFilter('dateTo', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Clear Filters */}
        <div className="flex items-end">
          <Button
            variant="outline"
            onClick={clearAllFilters}
            disabled={activeFilters.length === 0}
            className="w-full"
          >
            <X className="h-4 w-4 mr-2" />
            Limpar Filtros
          </Button>
        </div>
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground">Filtros ativos:</span>
          {activeFilters.map(([key, value]) => (
            <Badge key={key} variant="secondary" className="gap-1">
              {key === 'status' && `Status: ${statusOptions.find(s => s.value === value)?.label || value}`}
              {key === 'dateFrom' && `A partir de: ${value}`}
              {key === 'dateTo' && `Até: ${value}`}
              <button
                onClick={() => clearFilter(key as keyof TranscriptionFilters)}
                className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
