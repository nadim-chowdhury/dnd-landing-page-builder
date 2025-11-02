'use client';

import { useBuilderStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Undo,
  Redo,
  Eye,
  Monitor,
  Tablet,
  Smartphone,
  Download,
  Code,
  FileJson,
  Trash2,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { downloadFile, copyToClipboard } from '@/lib/utils';
import { toast } from 'sonner';

export function BuilderToolbar() {
  const {
    undo,
    redo,
    historyIndex,
    history,
    previewMode,
    togglePreview,
    deviceMode,
    setDeviceMode,
    components,
    exportJSON,
    clearAll,
  } = useBuilderStore();

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const handleExportHTML = () => {
    // Simple HTML export - you can enhance this
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Landing Page</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
  <!-- Your landing page components -->
  <div id="root">
    <!-- Components will be rendered here -->
  </div>
</body>
</html>`;
    downloadFile(html, 'landing-page.html', 'text/html');
    toast.success('HTML exported successfully!');
  };

  const handleExportJSON = () => {
    const json = exportJSON();
    downloadFile(json, 'landing-page.json', 'application/json');
    toast.success('JSON exported successfully!');
  };

  const handleCopyJSON = async () => {
    const json = exportJSON();
    const success = await copyToClipboard(json);
    if (success) {
      toast.success('JSON copied to clipboard!');
    } else {
      toast.error('Failed to copy JSON');
    }
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all components?')) {
      clearAll();
      toast.success('All components cleared');
    }
  };

  return (
    <div className="h-16 border-b bg-background flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold">Landing Page Builder</h1>
        <span className="text-sm text-muted-foreground">
          {components.length} {components.length === 1 ? 'component' : 'components'}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {/* History controls */}
        <Button variant="ghost" size="icon" onClick={undo} disabled={!canUndo} title="Undo">
          <Undo className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={redo} disabled={!canRedo} title="Redo">
          <Redo className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        {/* Device mode */}
        <Button
          variant={deviceMode === 'desktop' ? 'secondary' : 'ghost'}
          size="icon"
          onClick={() => setDeviceMode('desktop')}
          title="Desktop"
        >
          <Monitor className="h-4 w-4" />
        </Button>
        <Button
          variant={deviceMode === 'tablet' ? 'secondary' : 'ghost'}
          size="icon"
          onClick={() => setDeviceMode('tablet')}
          title="Tablet"
        >
          <Tablet className="h-4 w-4" />
        </Button>
        <Button
          variant={deviceMode === 'mobile' ? 'secondary' : 'ghost'}
          size="icon"
          onClick={() => setDeviceMode('mobile')}
          title="Mobile"
        >
          <Smartphone className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        {/* Preview */}
        <Button variant={previewMode ? 'secondary' : 'ghost'} size="icon" onClick={togglePreview} title="Toggle Preview">
          <Eye className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6" />

        {/* Export */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" title="Export">
              <Download className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleExportHTML}>
              <Code className="h-4 w-4 mr-2" />
              Export HTML
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleExportJSON}>
              <FileJson className="h-4 w-4 mr-2" />
              Export JSON
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleCopyJSON}>
              <FileJson className="h-4 w-4 mr-2" />
              Copy JSON
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Clear all */}
        <Button variant="ghost" size="icon" onClick={handleClearAll} title="Clear All">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
