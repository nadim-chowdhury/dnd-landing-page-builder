import { HeroContent, ComponentStyle } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface HeroComponentProps {
  content: HeroContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function HeroComponent({ content, style, isSelected, onClick }: HeroComponentProps) {
  const {
    title,
    subtitle,
    description,
    primaryButtonText,
    primaryButtonLink,
    secondaryButtonText,
    secondaryButtonLink,
    imageUrl,
    alignment = 'center',
    variant = 'default',
  } = content;

  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  const renderDefault = () => (
    <div className={cn('flex flex-col gap-8 max-w-4xl mx-auto', alignmentClasses[alignment])}>
      <div className="flex flex-col gap-4">
        {subtitle && (
          <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: style?.accentColor }}>
            {subtitle}
          </p>
        )}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight" style={{ color: style?.textColor }}>
          {title}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">{description}</p>
      </div>
      <div className={cn('flex gap-4', alignment === 'center' ? 'justify-center' : alignment === 'right' ? 'justify-end' : '')}>
        <Button size="lg" asChild>
          <a href={primaryButtonLink}>{primaryButtonText}</a>
        </Button>
        {secondaryButtonText && (
          <Button size="lg" variant="outline" asChild>
            <a href={secondaryButtonLink}>{secondaryButtonText}</a>
          </Button>
        )}
      </div>
    </div>
  );

  const renderSplit = () => (
    <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
      <div className="flex flex-col gap-6 text-left">
        {subtitle && (
          <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: style?.accentColor }}>
            {subtitle}
          </p>
        )}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight" style={{ color: style?.textColor }}>
          {title}
        </h1>
        <p className="text-lg text-muted-foreground">{description}</p>
        <div className="flex gap-4">
          <Button size="lg" asChild>
            <a href={primaryButtonLink}>{primaryButtonText}</a>
          </Button>
          {secondaryButtonText && (
            <Button size="lg" variant="outline" asChild>
              <a href={secondaryButtonLink}>{secondaryButtonText}</a>
            </Button>
          )}
        </div>
      </div>
      <div className="relative aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <span className="text-6xl">🎨</span>
          </div>
        )}
      </div>
    </div>
  );

  const renderCentered = () => (
    <div className="flex flex-col items-center text-center gap-8 max-w-5xl mx-auto">
      {subtitle && (
        <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: style?.accentColor }}>
          {subtitle}
        </p>
      )}
      <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight" style={{ color: style?.textColor }}>
        {title}
      </h1>
      <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl">{description}</p>
      <div className="flex gap-4 justify-center flex-wrap">
        <Button size="lg" asChild>
          <a href={primaryButtonLink}>{primaryButtonText}</a>
        </Button>
        {secondaryButtonText && (
          <Button size="lg" variant="outline" asChild>
            <a href={secondaryButtonLink}>{secondaryButtonText}</a>
          </Button>
        )}
      </div>
    </div>
  );

  const renderMinimal = () => (
    <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ color: style?.textColor }}>
        {title}
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground">{description}</p>
      <Button size="lg" asChild>
        <a href={primaryButtonLink}>{primaryButtonText}</a>
      </Button>
    </div>
  );

  const variantRenderers = {
    default: renderDefault,
    split: renderSplit,
    centered: renderCentered,
    minimal: renderMinimal,
  };

  return (
    <section
      className={cn(
        'relative py-20 md:py-32 px-6 md:px-8 cursor-pointer transition-all',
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
      {variantRenderers[variant]()}
    </section>
  );
}
