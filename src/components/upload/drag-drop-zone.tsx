'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Upload, FileAudio, AlertCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { AUDIO_FORMATS } from '@/lib/utils/constants';

interface DragDropZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
  className?: string;
}

export function DragDropZone({ onFileSelect, disabled = false, className }: DragDropZoneProps) {
  const [rejectedFiles, setRejectedFiles] = useState<any[]>([]);

  const onDrop = useCallback((acceptedFiles: File[], fileRejections: any[]) => {
    setRejectedFiles(fileRejections);
    
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: AUDIO_FORMATS.SUPPORTED.reduce((acc, format) => {
      acc[format] = [];
      return acc;
    }, {} as Record<string, string[]>),
    maxSize: AUDIO_FORMATS.MAX_SIZE,
    maxFiles: 1,
    multiple: false,
    disabled,
  });

  const clearRejectedFiles = () => {
    setRejectedFiles([]);
  };

  return (
    <div className={cn('space-y-4', className)}>
      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200',
          isDragActive && !isDragReject && 'border-primary bg-primary/5',
          isDragReject && 'border-red-500 bg-red-50 dark:bg-red-950/20',
          disabled && 'cursor-not-allowed opacity-50',
          !isDragActive && !isDragReject && 'border-muted-foreground/25 hover:border-muted-foreground/50'
        )}
      >
        <input {...getInputProps()} />
        
        <div className="space-y-4">
          {isDragReject ? (
            <>
              <AlertCircle className="h-16 w-16 mx-auto text-red-500" />
              <div>
                <h3 className="text-lg font-semibold text-red-700 dark:text-red-400">
                  Arquivo não suportado
                </h3>
                <p className="text-red-600 dark:text-red-500">
                  Use apenas arquivos de áudio válidos
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="relative">
                <Upload className="h-16 w-16 mx-auto text-muted-foreground" />
                {isDragActive && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FileAudio className="h-16 w-16 text-primary animate-pulse" />
                  </div>
                )}
              </div>
              
              <div>
                <h3 className="text-lg font-semibold">
                  {isDragActive ? 'Solte o arquivo aqui' : 'Faça upload do seu áudio'}
                </h3>
                <p className="text-muted-foreground mt-2">
                  {isDragActive 
                    ? 'Solte para fazer o upload'
                    : 'Arraste e solte ou clique para selecionar'
                  }
                </p>
              </div>
              
              {!isDragActive && (
                <Button size="lg" variant="outline" disabled={disabled}>
                  Selecionar Arquivo
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      {/* File Requirements */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="text-center p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium mb-1">Formatos</h4>
          <p className="text-muted-foreground">
            {AUDIO_FORMATS.EXTENSIONS.join(', ')}
          </p>
        </div>
        <div className="text-center p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium mb-1">Tamanho</h4>
          <p className="text-muted-foreground">
            Até {Math.round(AUDIO_FORMATS.MAX_SIZE / 1024 / 1024)}MB
          </p>
        </div>
        <div className="text-center p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium mb-1">Duração</h4>
          <p className="text-muted-foreground">
            Até {Math.round(AUDIO_FORMATS.MAX_DURATION / 3600)}h
          </p>
        </div>
      </div>

      {/* Rejected Files */}
      {rejectedFiles.length > 0 && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-red-700 dark:text-red-400">
              Arquivos rejeitados
            </h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearRejectedFiles}
              className="text-red-600 hover:text-red-700"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-2">
            {rejectedFiles.map((rejection, index) => (
              <div key={index} className="text-sm">
                <p className="font-medium text-red-600 dark:text-red-400">
                  {rejection.file.name}
                </p>
                <ul className="list-disc list-inside text-red-500 dark:text-red-400 ml-2">
                  {rejection.errors.map((error: any, errorIndex: number) => (
                    <li key={errorIndex}>
                      {error.code === 'file-too-large' && 'Arquivo muito grande'}
                      {error.code === 'file-invalid-type' && 'Tipo de arquivo não suportado'}
                      {error.code === 'too-many-files' && 'Muitos arquivos selecionados'}
                      {!['file-too-large', 'file-invalid-type', 'too-many-files'].includes(error.code) && error.message}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
