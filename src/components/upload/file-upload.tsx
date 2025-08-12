'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { useUpload } from '@/lib/hooks/use-upload';
import { Upload, FileAudio, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const ACCEPTED_FORMATS = {
  'audio/mpeg': ['.mp3'],
  'audio/wav': ['.wav'],
  'audio/mp4': ['.m4a', '.mp4'],
  'audio/flac': ['.flac'],
  'audio/aac': ['.aac'],
  'audio/ogg': ['.ogg'],
};

const MAX_SIZE = 200 * 1024 * 1024; // 200MB

export function FileUpload() {
  const { uploadFile } = useUpload();

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    if (rejectedFiles.length > 0) {
      const error = rejectedFiles[0].errors[0];
      console.error('File rejected:', error);
      return;
    }

    const file = acceptedFiles[0];
    if (file) {
      uploadFile(file);
    }
  }, [uploadFile]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: ACCEPTED_FORMATS,
    maxSize: MAX_SIZE,
    maxFiles: 1,
    multiple: false,
  });

  return (
    <div className="space-y-6">
      <div
        {...getRootProps()}
        className={cn(
          "upload-dropzone p-12 text-center cursor-pointer transition-all duration-200",
          isDragActive && !isDragReject && "dragover",
          isDragReject && "border-red-500 bg-red-50 dark:bg-red-950/20"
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
                <p className="text-muted-foreground">
                  Arraste e solte ou clique para selecionar
                </p>
              </div>
              
              <Button size="lg" variant="outline">
                Selecionar Arquivo
              </Button>
            </>
          )}
        </div>
      </div>

      {/* File Requirements */}
      <div className="grid md:grid-cols-3 gap-4 text-sm">
        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <h4 className="font-medium mb-1">Formatos</h4>
          <p className="text-muted-foreground">MP3, WAV, M4A, FLAC</p>
        </div>
        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <h4 className="font-medium mb-1">Tamanho</h4>
          <p className="text-muted-foreground">Até 200MB</p>
        </div>
        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <h4 className="font-medium mb-1">Duração</h4>
          <p className="text-muted-foreground">Até 4 horas</p>
        </div>
      </div>
    </div>
  );
}
