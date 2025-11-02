import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { ComponentType, ComponentContent, BuilderComponent } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Default content for each component type
export const getDefaultContent = (type: ComponentType): ComponentContent => {
  switch (type) {
    case 'hero':
      return {
        title: 'Build Your Dream Landing Page',
        subtitle: 'Welcome to Your Website',
        description: 'Create stunning landing pages with our drag-and-drop builder. No coding required.',
        primaryButtonText: 'Get Started',
        primaryButtonLink: '#',
        secondaryButtonText: 'Learn More',
        secondaryButtonLink: '#',
        alignment: 'center',
        variant: 'default',
      };

    case 'features':
      return {
        title: 'Powerful Features',
        subtitle: 'Everything you need',
        description: 'All the tools you need to build amazing landing pages',
        features: [
          { id: '1', icon: '⚡', title: 'Lightning Fast', description: 'Optimized for speed and performance' },
          { id: '2', icon: '🎨', title: 'Beautiful Design', description: 'Professionally designed components' },
          { id: '3', icon: '📱', title: 'Fully Responsive', description: 'Works perfectly on all devices' },
          { id: '4', icon: '🔧', title: 'Easy to Customize', description: 'Customize every aspect of your site' },
        ],
        layout: 'grid',
        columns: 3,
      };

    case 'pricing':
      return {
        title: 'Simple, Transparent Pricing',
        subtitle: 'Choose your plan',
        description: 'Select the perfect plan for your needs',
        tiers: [
          {
            id: '1',
            name: 'Starter',
            price: '$29',
            period: 'month',
            description: 'Perfect for individuals',
            features: ['5 Landing Pages', 'Basic Templates', 'Email Support', 'Export HTML'],
            buttonText: 'Get Started',
            buttonLink: '#',
          },
          {
            id: '2',
            name: 'Professional',
            price: '$79',
            period: 'month',
            description: 'For professionals',
            features: ['Unlimited Pages', 'Premium Templates', 'Priority Support', 'Export HTML & React', 'Custom Domain'],
            highlighted: true,
            buttonText: 'Get Started',
            buttonLink: '#',
          },
          {
            id: '3',
            name: 'Enterprise',
            price: '$199',
            period: 'month',
            description: 'For large teams',
            features: ['Everything in Pro', 'White Label', 'API Access', 'Dedicated Manager', 'Custom Training'],
            buttonText: 'Contact Sales',
            buttonLink: '#',
          },
        ],
      };

    case 'testimonials':
      return {
        title: 'What Our Customers Say',
        subtitle: 'Testimonials',
        testimonials: [
          {
            id: '1',
            name: 'Sarah Johnson',
            role: 'Marketing Director',
            company: 'TechCorp',
            content: 'This builder has transformed how we create landing pages. It\'s intuitive and powerful.',
            rating: 5,
          },
          {
            id: '2',
            name: 'Michael Chen',
            role: 'Founder',
            company: 'StartupXYZ',
            content: 'Amazing tool! We built our entire website in just a few hours. Highly recommended!',
            rating: 5,
          },
          {
            id: '3',
            name: 'Emily Davis',
            role: 'Designer',
            company: 'CreativeStudio',
            content: 'The design flexibility is incredible. I can create exactly what I envision.',
            rating: 5,
          },
        ],
        layout: 'grid',
      };

    case 'cta':
      return {
        title: 'Ready to Get Started?',
        description: 'Join thousands of users who are already building amazing landing pages.',
        buttonText: 'Start Building Now',
        buttonLink: '#',
        variant: 'default',
      };

    case 'faq':
      return {
        title: 'Frequently Asked Questions',
        subtitle: 'Got questions? We have answers',
        faqs: [
          { id: '1', question: 'How does the page builder work?', answer: 'Simply drag and drop components onto the canvas, customize them to your needs, and export your landing page.' },
          { id: '2', question: 'Can I export my landing page?', answer: 'Yes! You can export your landing page as HTML, React components, or JSON configuration.' },
          { id: '3', question: 'Is it responsive?', answer: 'Absolutely! All components are fully responsive and look great on all devices.' },
          { id: '4', question: 'Do I need coding knowledge?', answer: 'No coding required! Our visual builder makes it easy for anyone to create beautiful landing pages.' },
        ],
      };

    case 'footer':
      return {
        brandName: 'Your Brand',
        brandDescription: 'Building amazing landing pages made easy.',
        columns: [
          {
            id: '1',
            title: 'Product',
            links: [
              { id: '1', label: 'Features', href: '#features' },
              { id: '2', label: 'Pricing', href: '#pricing' },
              { id: '3', label: 'FAQ', href: '#faq' },
            ],
          },
          {
            id: '2',
            title: 'Company',
            links: [
              { id: '1', label: 'About', href: '#about' },
              { id: '2', label: 'Blog', href: '#blog' },
              { id: '3', label: 'Careers', href: '#careers' },
            ],
          },
          {
            id: '3',
            title: 'Legal',
            links: [
              { id: '1', label: 'Privacy', href: '#privacy' },
              { id: '2', label: 'Terms', href: '#terms' },
              { id: '3', label: 'Cookie Policy', href: '#cookies' },
            ],
          },
        ],
        socialLinks: {
          twitter: 'https://twitter.com',
          linkedin: 'https://linkedin.com',
          github: 'https://github.com',
        },
        copyrightText: '© 2024 Your Brand. All rights reserved.',
      };

    case 'stats':
      return {
        title: 'Trusted by Thousands',
        subtitle: 'Our Impact',
        stats: [
          { id: '1', value: '10,000+', label: 'Users', description: 'Active users worldwide' },
          { id: '2', value: '50,000+', label: 'Pages Created', description: 'Landing pages built' },
          { id: '3', value: '99.9%', label: 'Uptime', description: 'Reliable service' },
          { id: '4', value: '4.9/5', label: 'Rating', description: 'Customer satisfaction' },
        ],
        layout: 'horizontal',
      };

    case 'team':
      return {
        title: 'Meet Our Team',
        subtitle: 'The people behind the product',
        description: 'We\'re a passionate team dedicated to helping you build amazing landing pages.',
        members: [
          {
            id: '1',
            name: 'John Doe',
            role: 'CEO & Founder',
            bio: 'Passionate about making web design accessible to everyone.',
          },
          {
            id: '2',
            name: 'Jane Smith',
            role: 'Head of Design',
            bio: 'Creating beautiful and intuitive user experiences.',
          },
          {
            id: '3',
            name: 'Mike Johnson',
            role: 'Lead Developer',
            bio: 'Building powerful tools with cutting-edge technology.',
          },
        ],
        layout: 'grid',
      };

    case 'contact':
      return {
        title: 'Get in Touch',
        subtitle: 'Contact Us',
        description: 'Have questions? We\'d love to hear from you.',
        email: 'hello@example.com',
        phone: '+1 (555) 123-4567',
        address: '123 Main St, City, State 12345',
        showForm: true,
      };

    case 'newsletter':
      return {
        title: 'Subscribe to Our Newsletter',
        description: 'Get the latest updates and tips delivered to your inbox.',
        placeholder: 'Enter your email',
        buttonText: 'Subscribe',
        variant: 'inline',
      };

    case 'header':
      return {
        brandName: 'Your Brand',
        links: [
          { id: '1', label: 'Features', href: '#features' },
          { id: '2', label: 'Pricing', href: '#pricing' },
          { id: '3', label: 'About', href: '#about' },
          { id: '4', label: 'Contact', href: '#contact' },
        ],
        ctaButton: {
          text: 'Get Started',
          link: '#',
        },
        variant: 'default',
      };

    default:
      return {} as ComponentContent;
  }
};

// Export HTML
export const exportToHTML = (components: BuilderComponent[]): string => {
  const htmlParts = components.map((component) => {
    // This will be expanded with actual component rendering
    return `<!-- ${component.type} component -->`;
  });

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Landing Page</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
  ${htmlParts.join('\n')}
</body>
</html>
  `.trim();
};

// Copy to clipboard
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy:', err);
    return false;
  }
};

// Download file
export const downloadFile = (content: string, filename: string, type: string = 'text/html') => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
