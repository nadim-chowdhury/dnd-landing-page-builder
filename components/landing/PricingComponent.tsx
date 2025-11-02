import { PricingContent, ComponentStyle } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

interface PricingComponentProps {
  content: PricingContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function PricingComponent({ content, style, isSelected, onClick }: PricingComponentProps) {
  const { title, subtitle, description, tiers } = content;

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

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <Card
              key={tier.id}
              className={cn(
                'relative flex flex-col border-2 transition-all hover:shadow-xl',
                tier.highlighted && 'border-primary shadow-2xl scale-105 z-10'
              )}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="text-xs px-4 py-1">Most Popular</Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-5xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground ml-2">/{tier.period}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={tier.highlighted ? 'default' : 'outline'}
                  size="lg"
                  asChild
                >
                  <a href={tier.buttonLink}>{tier.buttonText}</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
