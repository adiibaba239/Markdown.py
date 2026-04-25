'use client';

import ReactMarkdown from 'react-markdown';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';

type MarkdownEditorProps = {
  value: string;
  onChange: (value: string) => void;
};

export function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
  return (
    <Tabs defaultValue="editor" className="flex flex-col h-full">
      <TabsList className="m-2 self-start">
        <TabsTrigger value="editor">Editor</TabsTrigger>
        <TabsTrigger value="preview">Preview</TabsTrigger>
      </TabsList>
      <TabsContent value="editor" className="flex-1 overflow-hidden mt-0">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Your converted Markdown will appear here..."
          className="h-full w-full resize-none border-0 rounded-none focus-visible:ring-0 font-code"
        />
      </TabsContent>
      <TabsContent value="preview" className="flex-1 overflow-hidden mt-0">
        <ScrollArea className="h-full">
          <div className="p-4 markdown-preview">
            <ReactMarkdown>{value || 'Preview will be shown here.'}</ReactMarkdown>
          </div>
        </ScrollArea>
      </TabsContent>
    </Tabs>
  );
}
