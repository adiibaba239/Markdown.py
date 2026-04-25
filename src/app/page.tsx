'use client';

import { useState, useCallback, useMemo } from 'react';
import { AppHeader } from '@/components/app-header';
import { PdfViewer } from '@/components/pdf-viewer';
import { MarkdownEditor } from '@/components/markdown-editor';
import { convertPdfToMarkdown, type TextItem } from '@/lib/pdf-to-markdown';
import { enhanceMarkdown } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';
import { UploadCloud, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
// ── LANDING PAGE IMPORT (new) ──
import { LandingPage } from '@/components/landing-page';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [textItems, setTextItems] = useState<TextItem[]>([]);
  const [markdown, setMarkdown] = useState<string>('');
  const [isConverting, setIsConverting] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  // ── LANDING STATE (new) ──
  const [showLanding, setShowLanding] = useState(true);
  const { toast } = useToast();

  const handleFileChange = (selectedFile: File | null) => {
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload a PDF file.',
        });
        return;
      }
      setFile(selectedFile);
      setMarkdown('');
      setTextItems([]);
      setIsConverting(true);
      // ── DISMISS LANDING ON FILE UPLOAD (new) ──
      setShowLanding(false);
    }
  };

  const handleTextExtracted = useCallback(
    async (items: TextItem[]) => {
      setTextItems(items);
      try {
        const md = await convertPdfToMarkdown(items);
        setMarkdown(md);
      } catch (error) {
        console.error('Error converting to Markdown:', error);
        toast({
          variant: 'destructive',
          title: 'Conversion Failed',
          description:
            'Could not convert the PDF to Markdown. The file might be corrupted or empty.',
        });
      } finally {
        setIsConverting(false);
      }
    },
    [toast]
  );
  
  const handleExtractionError = useCallback(() => {
    setIsConverting(false);
    toast({
        variant: 'destructive',
        title: 'PDF Parsing Failed',
        description: 'Could not read text from the PDF. It might be an image-based PDF or encrypted.',
    });
  }, [toast]);

  const handleEnhance = async () => {
    if (!markdown) return;
    setIsEnhancing(true);
    try {
      const enhanced = await enhanceMarkdown(markdown);
      setMarkdown(enhanced);
      toast({
        title: 'Success!',
        description: 'Markdown has been enhanced with AI.',
      });
    } catch (error) {
      console.error('Error enhancing Markdown:', error);
      toast({
        variant: 'destructive',
        title: 'Enhancement Failed',
        description: 'Could not enhance the Markdown using AI.',
      });
    } finally {
      setIsEnhancing(false);
    }
  };

  const fileUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  const handleDownload = () => {
    if (!markdown) return;
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${file?.name.replace('.pdf', '') || 'document'}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-sans">
      {/* ── LANDING PAGE GATE (new) ──
          To revert: remove this block and the showLanding state above */}
      {showLanding ? (
        <LandingPage
          onFileChange={handleFileChange}
          onGetStarted={() => setShowLanding(false)}
        />
      ) : (
        <>
          <AppHeader onFileChange={handleFileChange} onDownload={handleDownload} fileName={file?.name} />
          <main className="flex-1 overflow-hidden">
            {!file ? (
              <div className="flex items-center justify-center h-full">
                <Card className="w-full max-w-md text-center shadow-lg">
                  <CardContent className="p-10">
                    <UploadCloud className="mx-auto h-16 w-16 text-primary" />
                    <h2 className="mt-4 text-2xl font-bold text-primary">Upload a PDF to Start</h2>
                    <p className="mt-2 text-muted-foreground">
                      Drag and drop a file or click the upload button.
                    </p>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4 h-full p-4">
                <Card className="flex flex-col h-full overflow-hidden shadow-lg">
                  <PdfViewer 
                    fileUrl={fileUrl!} 
                    onTextExtracted={handleTextExtracted} 
                    onExtractionError={handleExtractionError}
                  />
                </Card>
                <Card className="flex flex-col h-full overflow-hidden shadow-lg">
                  {isConverting ? (
                    <div className="flex flex-col items-center justify-center h-full gap-4">
                      <Loader2 className="h-12 w-12 animate-spin text-primary" />
                      <p className="text-lg text-muted-foreground">Converting your PDF...</p>
                    </div>
                  ) : (
                    <div className="flex flex-col h-full">
                      <div className="p-2 border-b">
                        <Button onClick={handleEnhance} size="sm" disabled={isEnhancing || !markdown}>
                          {isEnhancing ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Enhancing...
                            </>
                          ) : (
                            'Enhance with AI'
                          )}
                        </Button>
                      </div>
                      <MarkdownEditor value={markdown} onChange={setMarkdown} />
                    </div>
                  )}
                </Card>
              </div>
            )}
          </main>
        </>
      )}
    </div>
  );
}
