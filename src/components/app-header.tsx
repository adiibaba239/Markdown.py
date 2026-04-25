'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload, Download } from 'lucide-react';
import { Logo } from './icons';

type AppHeaderProps = {
  onFileChange: (file: File | null) => void;
  onDownload: () => void;
  fileName: string | undefined;
};

export function AppHeader({ onFileChange, onDownload, fileName }: AppHeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    onFileChange(file || null);
    // Reset file input to allow re-uploading the same file
    if(event.target) {
        event.target.value = '';
    }
  };

  return (
    <header className="flex items-center justify-between p-4 border-b bg-card shadow-sm">
      <div className="flex items-center gap-3">
        <Logo className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold text-primary font-headline">
          MarkMyPDF
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={handleUploadClick}>
          <Upload className="mr-2 h-4 w-4" />
          Upload PDF
        </Button>
        <Input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          className="hidden"
          accept=".pdf"
        />
        <Button onClick={onDownload} disabled={!fileName}>
          <Download className="mr-2 h-4 w-4" />
          Export Markdown
        </Button>
      </div>
    </header>
  );
}
