import { FeaturesContent, ComponentStyle } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface FeaturesComponentProps {
  content: FeaturesContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function FeaturesComponent({ content, style, isSelected, onClick }: FeaturesComponentProps) {
  const { title, subtitle, description, features, layout = 'grid', columns = 3 } = content;

  const gridColumns = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  };

  const renderGrid = () => (
    <div className={cn('grid gap-8', gridColumns[columns])}>
      {features.map((feature) => (
        <Card key={feature.id} className="border-none shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <div className="text-4xl mb-4">{feature.icon}</div>
            <CardTitle className="text-xl">{feature.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-base">{feature.description}</CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderList = () => (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      {features.map((feature) => (
        <div key={feature.id} className="flex gap-6 items-start">
          <div className="text-4xl flex-shrink-0">{feature.icon}</div>
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-bold">{feature.title}</h3>
            <p className="text-muted-foreground text-lg">{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderCards = () => (
    <div className={cn('grid gap-6', gridColumns[columns])}>
      {features.map((feature) => (
        <div
          key={feature.id}
          className="group relative overflow-hidden rounded-xl border bg-card p-8 hover:shadow-xl transition-all"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10 flex flex-col gap-4">
            <div className="text-5xl">{feature.icon}</div>
            <h3 className="text-2xl font-bold">{feature.title}</h3>
            <p className="text-muted-foreground">{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const layoutRenderers = {
    grid: renderGrid,
    list: renderList,
    cards: renderCards,
  };

  return (
    <section
      className={cn(
        'relative py-20 px-6 md:px-8 cursor-pointer transition-all',
        isSelected && 'ring-2 ring-primary ring-offset-2'
      )}
      style={{
        backgroundColor: style?.backgroundColor,
        padding: style?.padding,
        margin: style?.margin,
        borderRadius: style?.borderRadius,
      }}
      onClick={onClick}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          {subtitle && (
            <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: style?.accentColor }}>
              {subtitle}
            </p>
          )}
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: style?.textColor }}>
            {title}
          </h2>
          {description && <p className="text-lg text-muted-foreground max-w-2xl">{description}</p>}
        </div>
        {layoutRenderers[layout]()}
      </div>
    </section>
  );
}
