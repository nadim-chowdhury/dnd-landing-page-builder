import { BuilderComponent } from '@/lib/types';
import { HeroComponent } from './HeroComponent';
import { FeaturesComponent } from './FeaturesComponent';
import { PricingComponent } from './PricingComponent';
import { TestimonialsComponent } from './TestimonialsComponent';
import { CTAComponent } from './CTAComponent';
import { FAQComponent } from './FAQComponent';
import { FooterComponent } from './FooterComponent';
import { StatsComponent } from './StatsComponent';
import { HeaderComponent } from './HeaderComponent';
import { TeamComponent } from './TeamComponent';
import { ContactComponent } from './ContactComponent';
import { NewsletterComponent } from './NewsletterComponent';

interface ComponentRendererProps {
  component: BuilderComponent;
  isSelected?: boolean;
  onClick?: () => void;
}

export function ComponentRenderer({ component, isSelected, onClick }: ComponentRendererProps) {
  const { type, content, style } = component;

  const componentMap = {
    hero: HeroComponent,
    features: FeaturesComponent,
    pricing: PricingComponent,
    testimonials: TestimonialsComponent,
    cta: CTAComponent,
    faq: FAQComponent,
    footer: FooterComponent,
    stats: StatsComponent,
    header: HeaderComponent,
    team: TeamComponent,
    contact: ContactComponent,
    newsletter: NewsletterComponent,
  };

  const Component = componentMap[type];

  if (!Component) {
    return (
      <div className="p-8 border border-dashed rounded-lg text-center">
        <p>Unknown component type: {type}</p>
      </div>
    );
  }

  return <Component content={content as any} style={style} isSelected={isSelected} onClick={onClick} />;
}
