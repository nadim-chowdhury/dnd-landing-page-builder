import { StatsContent, ComponentStyle } from '@/lib/types';
import { cn } from '@/lib/utils';

interface StatsComponentProps {
  content: StatsContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function StatsComponent({ content, style, isSelected, onClick }: StatsComponentProps) {
  const { title, subtitle, stats, layout = 'horizontal' } = content;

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
        {(title || subtitle) && (
          <div className="flex flex-col items-center text-center gap-4 mb-16">
            {subtitle && (
              <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: style?.accentColor }}>
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-4xl md:text-5xl font-bold" style={{ color: style?.textColor }}>
                {title}
              </h2>
            )}
          </div>
        )}

        <div className={cn('grid gap-8', layout === 'grid' ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-4')}>
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center text-center gap-2">
              <div className="text-5xl md:text-6xl font-bold" style={{ color: style?.accentColor || style?.textColor }}>
                {stat.value}
              </div>
              <div className="text-xl font-semibold">{stat.label}</div>
              {stat.description && <p className="text-sm text-muted-foreground">{stat.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
