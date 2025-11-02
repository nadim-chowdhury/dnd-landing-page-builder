'use client';

import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortingStrategy, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { useBuilderStore } from '@/lib/store';
import { DraggableComponent } from './DraggableComponent';
import { ComponentRenderer } from '../landing/ComponentRenderer';
import { cn } from '@/lib/utils';

interface BuilderCanvasProps {
  className?: string;
}

export function BuilderCanvas({ className }: BuilderCanvasProps) {
  const {
    components,
    selectedComponentId,
    selectComponent,
    reorderComponents,
    duplicateComponent,
    deleteComponent,
    previewMode,
    deviceMode,
  } = useBuilderStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor)
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = components.findIndex((c) => c.id === active.id);
      const newIndex = components.findIndex((c) => c.id === over.id);
      const newOrder = arrayMove(components, oldIndex, newIndex);
      reorderComponents(newOrder);
    }
  };

  const deviceWidths = {
    desktop: 'max-w-full',
    tablet: 'max-w-3xl',
    mobile: 'max-w-sm',
  };

  if (components.length === 0) {
    return (
      <div className={cn('flex-1 flex items-center justify-center bg-muted/20', className)}>
        <div className="text-center space-y-4">
          <div className="text-6xl">🎨</div>
          <h3 className="text-2xl font-semibold">Start Building Your Landing Page</h3>
          <p className="text-muted-foreground">Drag components from the sidebar to get started</p>
        </div>
      </div>
    );
  }

  if (previewMode) {
    return (
      <div className={cn('flex-1 overflow-auto bg-background', className)}>
        <div className={cn('mx-auto transition-all', deviceWidths[deviceMode])}>
          {components.map((component) => (
            <ComponentRenderer key={component.id} component={component} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex-1 overflow-auto bg-muted/20 p-8', className)}>
      <div className={cn('mx-auto bg-white shadow-lg min-h-screen transition-all', deviceWidths[deviceMode])}>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
          modifiers={[restrictToVerticalAxis]}
        >
          <SortableContext items={components.map((c) => c.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-0 pl-12">
              {components.map((component) => (
                <DraggableComponent
                  key={component.id}
                  component={component}
                  isSelected={selectedComponentId === component.id}
                  onSelect={() => selectComponent(component.id)}
                  onDuplicate={() => duplicateComponent(component.id)}
                  onDelete={() => deleteComponent(component.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
}
