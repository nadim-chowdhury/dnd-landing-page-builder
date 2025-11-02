import { TeamContent, ComponentStyle } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';

interface TeamComponentProps {
  content: TeamContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function TeamComponent({ content, style, isSelected, onClick }: TeamComponentProps) {
  const { title, subtitle, description, members, layout = 'grid' } = content;

  const socialIcons = {
    twitter: FaTwitter,
    linkedin: FaLinkedin,
    github: FaGithub,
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

        <div className={cn('grid gap-8', layout === 'grid' ? 'md:grid-cols-3' : 'md:grid-cols-1 max-w-3xl mx-auto')}>
          {members.map((member) => (
            <Card key={member.id} className="border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center gap-4">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback className="text-2xl">{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                  {member.bio && <p className="text-sm">{member.bio}</p>}
                  {member.socialLinks && (
                    <div className="flex gap-4">
                      {Object.entries(member.socialLinks).map(([key, url]) => {
                        if (!url) return null;
                        const Icon = socialIcons[key as keyof typeof socialIcons];
                        return (
                          <a key={key} href={url} className="text-muted-foreground hover:text-primary transition-colors">
                            <Icon className="h-5 w-5" />
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
