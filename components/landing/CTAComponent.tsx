import { CTAContent, ComponentStyle } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface CTAComponentProps {
  content: CTAContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function CTAComponent({ content, style, isSelected, onClick }: CTAComponentProps) {
  const { title, description, buttonText, buttonLink, variant = 'default' } = content;

  const renderDefault = () => (
    <div className="flex flex-col items-center text-center gap-8">
      <div className="flex flex-col gap-4 max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-bold" style={{ color: style?.textColor }}>
          {title}
        </h2>
        <p className="text-xl text-muted-foreground">{description}</p>
      </div>
      <Button size="lg" asChild>
        <a href={buttonLink}>{buttonText}</a>
      </Button>
    </div>
  );

  const renderGradient = () => (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary/60 p-12 md:p-16">
      <div className="flex flex-col items-center text-center gap-8 relative z-10">
        <div className="flex flex-col gap-4 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white">{title}</h2>
          <p className="text-xl text-white/90">{description}</p>
        </div>
        <Button size="lg" variant="secondary" asChild>
          <a href={buttonLink}>{buttonText}</a>
        </Button>
      </div>
      <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
    </div>
  );

  const renderSplit = () => (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div className="flex flex-col gap-4">
        <h2 className="text-4xl md:text-5xl font-bold" style={{ color: style?.textColor }}>
          {title}
        </h2>
        <p className="text-xl text-muted-foreground">{description}</p>
      </div>
      <div className="flex justify-center md:justify-end">
        <Button size="lg" asChild>
          <a href={buttonLink}>{buttonText}</a>
        </Button>
      </div>
    </div>
  );

  const renderMinimal = () => (
    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
      <h2 className="text-3xl md:text-4xl font-bold" style={{ color: style?.textColor }}>
        {title}
      </h2>
      <Button size="lg" asChild>
        <a href={buttonLink}>{buttonText}</a>
      </Button>
    </div>
  );

  const variantRenderers = {
    default: renderDefault,
    gradient: renderGradient,
    split: renderSplit,
    minimal: renderMinimal,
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
      <div className="max-w-7xl mx-auto">{variantRenderers[variant]()}</div>
    </section>
  );
}
