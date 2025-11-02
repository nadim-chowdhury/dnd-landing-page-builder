import { HeaderContent, ComponentStyle } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface HeaderComponentProps {
  content: HeaderContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function HeaderComponent({ content, style, isSelected, onClick }: HeaderComponentProps) {
  const { brandName, logo, links, ctaButton, variant = 'default' } = content;

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b cursor-pointer transition-all backdrop-blur-sm',
        variant === 'transparent' && 'border-none bg-transparent',
        isSelected && 'ring-2 ring-primary ring-offset-2'
      )}
      style={{
        backgroundColor: style?.backgroundColor || (variant === 'transparent' ? 'transparent' : '#fff'),
        padding: style?.padding,
        margin: style?.margin,
      }}
      onClick={onClick}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {logo && <img src={logo} alt={brandName} className="h-8 w-auto" />}
            <span className="text-xl font-bold" style={{ color: style?.textColor }}>
              {brandName}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-sm font-medium hover:text-primary transition-colors"
                style={{ color: style?.textColor }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {ctaButton && (
            <Button asChild>
              <a href={ctaButton.link}>{ctaButton.text}</a>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
