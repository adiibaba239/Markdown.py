'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy, PDFPageProxy, TextItem as PdfjsTextItem } from 'pdfjs-dist/types/src/display/api';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import type { TextItem } from '@/lib/pdf-to-markdown';

if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
}

type PdfViewerProps = {
  fileUrl: string;
  onTextExtracted: (textItems: TextItem[]) => void;
  onExtractionError: () => void;
};

export function PdfViewer({ fileUrl, onTextExtracted, onExtractionError }: PdfViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1.5);
  const [isLoading, setIsLoading] = useState(true);

  const renderPage = useCallback(async (pageNum: number, pdfToRender: PDFDocumentProxy) => {
    const page = await pdfToRender.getPage(pageNum);
    const viewport = page.getViewport({ scale });
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.height = viewport.height;
    canvas.width = viewport.width;
    const renderContext = {
      canvasContext: canvas.getContext('2d')!,
      viewport,
    };
    await page.render(renderContext).promise;
  }, [scale]);

  useEffect(() => {
    const loadPdf = async () => {
      setIsLoading(true);
      try {
        const loadingTask = pdfjsLib.getDocument(fileUrl);
        const pdfDoc = await loadingTask.promise;
        setPdf(pdfDoc);
        setNumPages(pdfDoc.numPages);
        
        const allTextItems: TextItem[] = [];
        for (let i = 1; i <= pdfDoc.numPages; i++) {
          const page = await pdfDoc.getPage(i);
          const textContent = await page.getTextContent();
          allTextItems.push(...textContent.items as TextItem[]);
        }
        
        onTextExtracted(allTextItems);
      } catch (error) {
        console.error('Error loading or parsing PDF:', error);
        onExtractionError();
      } finally {
        setIsLoading(false);
      }
    };
    if (fileUrl) {
      loadPdf();
    }
  }, [fileUrl, onTextExtracted, onExtractionError]);

  useEffect(() => {
    if (pdf) {
      renderPage(currentPage, pdf);
    }
  }, [pdf, currentPage, renderPage]);

  const goToPrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const goToNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, numPages));
  const zoomIn = () => setScale((prev) => Math.min(prev + 0.2, 3));
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.2, 0.5));

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex items-center justify-center p-2 border-b bg-muted/50 gap-2">
        <Button variant="ghost" size="icon" onClick={goToPrevPage} disabled={currentPage <= 1}>
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <span>
          Page {currentPage} of {numPages || '?'}
        </span>
        <Button variant="ghost" size="icon" onClick={goToNextPage} disabled={currentPage >= (numPages || 0)}>
          <ChevronRight className="h-5 w-5" />
        </Button>
        <div className="w-px bg-border h-6 mx-2"></div>
        <Button variant="ghost" size="icon" onClick={zoomOut}>
          <ZoomOut className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={zoomIn}>
          <ZoomIn className="h-5 w-5" />
        </Button>
      </div>
      <ScrollArea className="flex-1 bg-secondary/30">
        <div className="flex justify-center items-start p-4 min-h-full">
          {isLoading && <Skeleton className="w-[800px] h-[1100px]" />}
          <canvas ref={canvasRef} className="shadow-lg" style={{ display: isLoading ? 'none' : 'block' }} />
        </div>
      </ScrollArea>
    </div>
  );
}
