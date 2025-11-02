'use client';

import { useBuilderStore } from '@/lib/store';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Palette, Type, Layout, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export function PropertiesPanel() {
  const { components, selectedComponentId, updateComponent } = useBuilderStore();

  const selectedComponent = components.find((c) => c.id === selectedComponentId);

  if (!selectedComponent) {
    return (
      <div className="w-96 border-l bg-background flex items-center justify-center p-6">
        <div className="text-center space-y-2">
          <Settings className="h-12 w-12 mx-auto text-muted-foreground" />
          <h3 className="font-semibold">No Component Selected</h3>
          <p className="text-sm text-muted-foreground">Select a component to edit its properties</p>
        </div>
      </div>
    );
  }

  const updateContent = (key: string, value: any) => {
    updateComponent(selectedComponent.id, {
      content: {
        ...selectedComponent.content,
        [key]: value,
      },
    });
  };

  const updateStyle = (key: string, value: any) => {
    updateComponent(selectedComponent.id, {
      style: {
        ...selectedComponent.style,
        [key]: value,
      },
    });
  };

  const renderContentEditor = () => {
    const { type, content } = selectedComponent;

    // Common fields for most components
    const renderCommonFields = () => (
      <>
        {'title' in content && (
          <div className="space-y-2">
            <Label>Title</Label>
            <Input
              value={(content as any).title || ''}
              onChange={(e) => updateContent('title', e.target.value)}
              placeholder="Enter title"
            />
          </div>
        )}
        {'subtitle' in content && (
          <div className="space-y-2">
            <Label>Subtitle</Label>
            <Input
              value={(content as any).subtitle || ''}
              onChange={(e) => updateContent('subtitle', e.target.value)}
              placeholder="Enter subtitle"
            />
          </div>
        )}
        {'description' in content && (
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={(content as any).description || ''}
              onChange={(e) => updateContent('description', e.target.value)}
              placeholder="Enter description"
              rows={3}
            />
          </div>
        )}
      </>
    );

    // Specific fields based on component type
    switch (type) {
      case 'hero':
        return (
          <div className="space-y-4">
            {renderCommonFields()}
            <div className="space-y-2">
              <Label>Primary Button Text</Label>
              <Input
                value={(content as any).primaryButtonText || ''}
                onChange={(e) => updateContent('primaryButtonText', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Primary Button Link</Label>
              <Input
                value={(content as any).primaryButtonLink || ''}
                onChange={(e) => updateContent('primaryButtonLink', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Secondary Button Text</Label>
              <Input
                value={(content as any).secondaryButtonText || ''}
                onChange={(e) => updateContent('secondaryButtonText', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Alignment</Label>
              <Select value={(content as any).alignment || 'center'} onValueChange={(val) => updateContent('alignment', val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Variant</Label>
              <Select value={(content as any).variant || 'default'} onValueChange={(val) => updateContent('variant', val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="split">Split</SelectItem>
                  <SelectItem value="centered">Centered</SelectItem>
                  <SelectItem value="minimal">Minimal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'cta':
        return (
          <div className="space-y-4">
            {renderCommonFields()}
            <div className="space-y-2">
              <Label>Button Text</Label>
              <Input
                value={(content as any).buttonText || ''}
                onChange={(e) => updateContent('buttonText', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Button Link</Label>
              <Input
                value={(content as any).buttonLink || ''}
                onChange={(e) => updateContent('buttonLink', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Variant</Label>
              <Select value={(content as any).variant || 'default'} onValueChange={(val) => updateContent('variant', val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="gradient">Gradient</SelectItem>
                  <SelectItem value="split">Split</SelectItem>
                  <SelectItem value="minimal">Minimal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'features':
        return (
          <div className="space-y-4">
            {renderCommonFields()}
            <div className="space-y-2">
              <Label>Layout</Label>
              <Select value={(content as any).layout || 'grid'} onValueChange={(val) => updateContent('layout', val)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="grid">Grid</SelectItem>
                  <SelectItem value="list">List</SelectItem>
                  <SelectItem value="cards">Cards</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Columns</Label>
              <Select value={String((content as any).columns || 3)} onValueChange={(val) => updateContent('columns', Number(val))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 Columns</SelectItem>
                  <SelectItem value="3">3 Columns</SelectItem>
                  <SelectItem value="4">4 Columns</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      default:
        return <div className="space-y-4">{renderCommonFields()}</div>;
    }
  };

  const renderStyleEditor = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Background Color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={selectedComponent.style?.backgroundColor || '#ffffff'}
            onChange={(e) => updateStyle('backgroundColor', e.target.value)}
            className="w-16 h-10 p-1"
          />
          <Input
            value={selectedComponent.style?.backgroundColor || ''}
            onChange={(e) => updateStyle('backgroundColor', e.target.value)}
            placeholder="#ffffff"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Text Color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={selectedComponent.style?.textColor || '#000000'}
            onChange={(e) => updateStyle('textColor', e.target.value)}
            className="w-16 h-10 p-1"
          />
          <Input
            value={selectedComponent.style?.textColor || ''}
            onChange={(e) => updateStyle('textColor', e.target.value)}
            placeholder="#000000"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Accent Color</Label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={selectedComponent.style?.accentColor || '#3b82f6'}
            onChange={(e) => updateStyle('accentColor', e.target.value)}
            className="w-16 h-10 p-1"
          />
          <Input
            value={selectedComponent.style?.accentColor || ''}
            onChange={(e) => updateStyle('accentColor', e.target.value)}
            placeholder="#3b82f6"
          />
        </div>
      </div>

      <Separator />

      <div className="space-y-2">
        <Label>Padding</Label>
        <Input
          value={selectedComponent.style?.padding || ''}
          onChange={(e) => updateStyle('padding', e.target.value)}
          placeholder="e.g. 2rem"
        />
      </div>

      <div className="space-y-2">
        <Label>Margin</Label>
        <Input
          value={selectedComponent.style?.margin || ''}
          onChange={(e) => updateStyle('margin', e.target.value)}
          placeholder="e.g. 1rem 0"
        />
      </div>

      <div className="space-y-2">
        <Label>Border Radius</Label>
        <Input
          value={selectedComponent.style?.borderRadius || ''}
          onChange={(e) => updateStyle('borderRadius', e.target.value)}
          placeholder="e.g. 0.5rem"
        />
      </div>
    </div>
  );

  return (
    <div className="w-96 border-l bg-background flex flex-col">
      <div className="p-6 border-b">
        <h2 className="text-lg font-semibold capitalize">{selectedComponent.type} Component</h2>
        <p className="text-sm text-muted-foreground">Customize your component</p>
      </div>

      <Tabs defaultValue="content" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-2 mx-6 mt-4">
          <TabsTrigger value="content">
            <Type className="h-4 w-4 mr-2" />
            Content
          </TabsTrigger>
          <TabsTrigger value="style">
            <Palette className="h-4 w-4 mr-2" />
            Style
          </TabsTrigger>
        </TabsList>

        <ScrollArea className="flex-1">
          <TabsContent value="content" className="p-6 space-y-4 m-0">
            {renderContentEditor()}
          </TabsContent>

          <TabsContent value="style" className="p-6 space-y-4 m-0">
            {renderStyleEditor()}
          </TabsContent>
        </ScrollArea>
      </Tabs>
    </div>
  );
}
