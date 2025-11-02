import { NewsletterContent, ComponentStyle } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface NewsletterComponentProps {
  content: NewsletterContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function NewsletterComponent({ content, style, isSelected, onClick }: NewsletterComponentProps) {
  const { title, description, placeholder = 'Enter your email', buttonText = 'Subscribe', variant = 'inline' } = content;

  const renderInline = () => (
    <div className="flex flex-col gap-4 max-w-xl mx-auto text-center">
      <h3 className="text-2xl font-bold" style={{ color: style?.textColor }}>
        {title}
      </h3>
      {description && <p className="text-muted-foreground">{description}</p>}
      <div className="flex gap-2">
        <Input type="email" placeholder={placeholder} className="flex-1" />
        <Button>{buttonText}</Button>
      </div>
    </div>
  );

  const renderCard = () => (
    <div className="max-w-xl mx-auto p-8 rounded-lg border bg-card shadow-lg">
      <div className="flex flex-col gap-4 text-center">
        <h3 className="text-2xl font-bold" style={{ color: style?.textColor }}>
          {title}
        </h3>
        {description && <p className="text-muted-foreground">{description}</p>}
        <div className="flex gap-2">
          <Input type="email" placeholder={placeholder} className="flex-1" />
          <Button>{buttonText}</Button>
        </div>
      </div>
    </div>
  );

  const renderMinimal = () => (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
      <div>
        <h3 className="text-xl font-bold" style={{ color: style?.textColor }}>
          {title}
        </h3>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      <div className="flex gap-2 w-full md:w-auto">
        <Input type="email" placeholder={placeholder} className="md:w-64" />
        <Button>{buttonText}</Button>
      </div>
    </div>
  );

  const variantRenderers = {
    inline: renderInline,
    card: renderCard,
    minimal: renderMinimal,
  };

  return (
    <section
      className={cn(
        'relative py-16 px-6 md:px-8 cursor-pointer transition-all',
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
