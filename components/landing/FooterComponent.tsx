import { FooterContent, ComponentStyle } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { FaTwitter, FaFacebook, FaLinkedin, FaInstagram, FaGithub } from 'react-icons/fa';

interface FooterComponentProps {
  content: FooterContent;
  style?: ComponentStyle;
  isSelected?: boolean;
  onClick?: () => void;
}

export function FooterComponent({ content, style, isSelected, onClick }: FooterComponentProps) {
  const { brandName, brandDescription, columns, socialLinks, copyrightText } = content;

  const socialIcons = {
    twitter: FaTwitter,
    facebook: FaFacebook,
    linkedin: FaLinkedin,
    instagram: FaInstagram,
    github: FaGithub,
  };

  return (
    <footer
      className={cn(
        'relative py-12 px-6 md:px-8 cursor-pointer transition-all',
        isSelected && 'ring-2 ring-primary ring-offset-2'
      )}
      style={{
        backgroundColor: style?.backgroundColor || '#000',
        padding: style?.padding,
        margin: style?.margin,
        borderRadius: style?.borderRadius,
      }}
      onClick={onClick}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-white">{brandName}</h3>
            {brandDescription && <p className="text-sm text-gray-400">{brandDescription}</p>}
          </div>
          {columns.map((column) => (
            <div key={column.id}>
              <h4 className="font-semibold mb-4 text-white">{column.title}</h4>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.id}>
                    <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">{copyrightText}</p>
          {socialLinks && (
            <div className="flex gap-4">
              {Object.entries(socialLinks).map(([key, url]) => {
                if (!url) return null;
                const Icon = socialIcons[key as keyof typeof socialIcons];
                return (
                  <a key={key} href={url} className="text-gray-400 hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
