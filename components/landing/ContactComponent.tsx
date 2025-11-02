import { ContactContent, ComponentStyle } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin } from 'lucide-react';

interface ContactComponentProps {
  content: ContactContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function ContactComponent({ content, style, isSelected, onClick }: ContactComponentProps) {
  const { title, subtitle, description, email, phone, address, showForm = true } = content;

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

        <div className="grid md:grid-cols-2 gap-12">
          <div className="flex flex-col gap-6">
            {email && (
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a href={`mailto:${email}`} className="text-muted-foreground hover:text-primary transition-colors">
                    {email}
                  </a>
                </div>
              </div>
            )}
            {phone && (
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <a href={`tel:${phone}`} className="text-muted-foreground hover:text-primary transition-colors">
                    {phone}
                  </a>
                </div>
              </div>
            )}
            {address && (
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Address</h3>
                  <p className="text-muted-foreground">{address}</p>
                </div>
              </div>
            )}
          </div>

          {showForm && (
            <form className="flex flex-col gap-4">
              <Input placeholder="Your Name" />
              <Input type="email" placeholder="Your Email" />
              <Input placeholder="Subject" />
              <Textarea placeholder="Your Message" rows={5} />
              <Button type="submit">Send Message</Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
