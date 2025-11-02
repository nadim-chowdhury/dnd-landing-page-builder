import { TestimonialsContent, ComponentStyle } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

interface TestimonialsComponentProps {
  content: TestimonialsContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function TestimonialsComponent({ content, style, isSelected, onClick }: TestimonialsComponentProps) {
  const { title, subtitle, testimonials, layout = 'grid' } = content;

  const renderStars = (rating?: number) => {
    if (!rating) return null;
    return (
      <div className="flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
    );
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
        </div>

        <div className={cn('grid gap-8', layout === 'grid' && 'md:grid-cols-3')}>
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="flex flex-col gap-4">
                  {renderStars(testimonial.rating)}
                  <p className="text-lg">{testimonial.content}</p>
                  <div className="flex items-center gap-4 mt-4">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
