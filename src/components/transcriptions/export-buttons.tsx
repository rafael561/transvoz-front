'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTranscription } from '@/lib/hooks/use-transcriptions';
import { Download, FileText, Subtitles, Code, Loader2 } from 'lucide-react';

interface ExportButtonsProps {
  transcriptionId: string;
}

export function ExportButtons({ transcriptionId }: ExportButtonsProps) {
  const [exportingFormat, setExportingFormat] = useState<string | null>(null);
  const { exportText, exportSrt, isExporting } = useTranscription(transcriptionId);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleExport = async (format: 'text' | 'srt' | 'json') => {
    try {
      setExportingFormat(format);
      
      let result;
      let filename;
      let contentType;

      switch (format) {
        case 'text':
          result = await exportText();
          filename = `transcricao-${transcriptionId}.txt`;
          contentType = 'text/plain';
          break;
        case 'srt':
          result = await exportSrt();
          filename = `transcricao-${transcriptionId}.srt`;
          contentType = 'text/plain';
          break;
        case 'json':
          // For JSON, we'll export the transcription data
          result = JSON.stringify({ transcriptionId, format: 'json' }, null, 2);
          filename = `transcricao-${transcriptionId}.json`;
          contentType = 'application/json';
          break;
        default:
          throw new Error('Formato não suportado');
      }

      // Create download
      const blob = new Blob([result], { type: contentType });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      setMessage({
        type: 'success',
        text: `Arquivo ${filename} foi baixado com sucesso.`
      });
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Ocorreu um erro ao baixar o arquivo. Tente novamente.'
      });
    } finally {
      setExportingFormat(null);
      // Clear message after 3 seconds
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div className="relative">
      {message && (
        <div className={`absolute top-full left-0 mt-2 p-2 rounded text-sm z-10 ${
          message.type === 'success' 
            ? 'bg-green-100 text-green-800 border border-green-200'
            : 'bg-red-100 text-red-800 border border-red-200'
        }`}>
          {message.text}
        </div>
      )}
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" disabled={isExporting}>
            {isExporting ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Download className="h-4 w-4 mr-2" />
            )}
            {exportingFormat ? `Baixando ${exportingFormat.toUpperCase()}...` : 'Baixar'}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem 
            onClick={() => handleExport('text')}
            disabled={exportingFormat !== null}
          >
            <FileText className="h-4 w-4 mr-2" />
            Texto Simples (.txt)
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => handleExport('srt')}
            disabled={exportingFormat !== null}
          >
            <Subtitles className="h-4 w-4 mr-2" />
            Legendas SRT (.srt)
          </DropdownMenuItem>
          <DropdownMenuItem 
            onClick={() => handleExport('json')}
            disabled={exportingFormat !== null}
          >
            <Code className="h-4 w-4 mr-2" />
            Dados JSON (.json)
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
