'use client';

import { ComponentType } from '@/lib/types';
import { useBuilderStore } from '@/lib/store';
import { getDefaultContent } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  LayoutTemplate,
  Sparkles,
  DollarSign,
  MessageSquare,
  Phone,
  HelpCircle,
  Users,
  BarChart3,
  Mail,
  Navigation,
} from 'lucide-react';

const componentCategories = [
  {
    name: 'Headers & Navigation',
    components: [
      { type: 'header' as ComponentType, label: 'Header', icon: Navigation, description: 'Navigation bar with logo and links' },
    ],
  },
  {
    name: 'Hero Sections',
    components: [
      { type: 'hero' as ComponentType, label: 'Hero', icon: LayoutTemplate, description: 'Eye-catching hero section' },
    ],
  },
  {
    name: 'Content',
    components: [
      { type: 'features' as ComponentType, label: 'Features', icon: Sparkles, description: 'Showcase your features' },
      { type: 'stats' as ComponentType, label: 'Stats', icon: BarChart3, description: 'Display statistics and metrics' },
      { type: 'testimonials' as ComponentType, label: 'Testimonials', icon: MessageSquare, description: 'Customer testimonials' },
      { type: 'team' as ComponentType, label: 'Team', icon: Users, description: 'Meet the team section' },
    ],
  },
  {
    name: 'Conversion',
    components: [
      { type: 'pricing' as ComponentType, label: 'Pricing', icon: DollarSign, description: 'Pricing tables' },
      { type: 'cta' as ComponentType, label: 'Call to Action', icon: Phone, description: 'Convert visitors' },
      { type: 'newsletter' as ComponentType, label: 'Newsletter', icon: Mail, description: 'Email signup form' },
    ],
  },
  {
    name: 'Support',
    components: [
      { type: 'faq' as ComponentType, label: 'FAQ', icon: HelpCircle, description: 'Frequently asked questions' },
      { type: 'contact' as ComponentType, label: 'Contact', icon: Phone, description: 'Contact information and form' },
    ],
  },
  {
    name: 'Footer',
    components: [
      { type: 'footer' as ComponentType, label: 'Footer', icon: LayoutTemplate, description: 'Site footer with links' },
    ],
  },
];

export function BuilderSidebar() {
  const { addComponent } = useBuilderStore();

  const handleAddComponent = (type: ComponentType) => {
    const content = getDefaultContent(type);
    addComponent(type, content);
  };

  return (
    <div className="w-80 border-r bg-background flex flex-col">
      <div className="p-6 border-b">
        <h2 className="text-lg font-semibold">Components</h2>
        <p className="text-sm text-muted-foreground">Drag and drop to build your page</p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {componentCategories.map((category) => (
            <div key={category.name}>
              <h3 className="text-sm font-medium text-muted-foreground mb-3">{category.name}</h3>
              <div className="space-y-2">
                {category.components.map((component) => {
                  const Icon = component.icon;
                  return (
                    <Button
                      key={component.type}
                      variant="outline"
                      className="w-full justify-start h-auto py-3 px-4 hover:bg-primary hover:text-primary-foreground transition-all"
                      onClick={() => handleAddComponent(component.type)}
                    >
                      <div className="flex items-start gap-3 w-full">
                        <Icon className="h-5 w-5 flex-shrink-0 mt-0.5" />
                        <div className="flex flex-col items-start text-left">
                          <span className="font-medium">{component.label}</span>
                          <span className="text-xs opacity-75">{component.description}</span>
                        </div>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
