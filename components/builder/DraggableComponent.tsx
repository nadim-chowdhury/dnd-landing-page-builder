'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { BuilderComponent } from '@/lib/types';
import { ComponentRenderer } from '../landing/ComponentRenderer';
import { GripVertical, Copy, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface DraggableComponentProps {
  component: BuilderComponent;
  isSelected: boolean;
  onSelect: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

export function DraggableComponent({
  component,
  isSelected,
  onSelect,
  onDuplicate,
  onDelete,
}: DraggableComponentProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: component.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn('relative group', isDragging && 'opacity-50', isSelected && 'ring-2 ring-primary')}
    >
      {/* Drag handle and actions */}
      <div
        className={cn(
          'absolute -left-12 top-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity',
          isSelected && 'opacity-100'
        )}
      >
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8 cursor-grab active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline" className="h-8 w-8" onClick={onDuplicate}>
          <Copy className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline" className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground" onClick={onDelete}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <ComponentRenderer component={component} isSelected={isSelected} onClick={onSelect} />
    </div>
  );
}
