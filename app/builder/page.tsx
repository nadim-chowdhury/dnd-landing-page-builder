'use client';

import { BuilderToolbar } from '@/components/builder/BuilderToolbar';
import { BuilderSidebar } from '@/components/builder/BuilderSidebar';
import { BuilderCanvas } from '@/components/builder/BuilderCanvas';
import { PropertiesPanel } from '@/components/builder/PropertiesPanel';
import { Toaster } from '@/components/ui/sonner';

export default function BuilderPage() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <BuilderToolbar />
      <div className="flex-1 flex overflow-hidden">
        <BuilderSidebar />
        <BuilderCanvas />
        <PropertiesPanel />
      </div>
      <Toaster />
    </div>
  );
}
