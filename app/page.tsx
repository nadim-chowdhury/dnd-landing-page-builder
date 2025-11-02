import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LayoutTemplate, Sparkles, Code, Zap, Download, Palette } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LayoutTemplate className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Landing Page Builder</span>
          </div>
          <Link href="/builder">
            <Button>Launch Builder</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <Badge className="mb-4">Professional Drag & Drop Builder</Badge>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Build Stunning Landing Pages
            <br />
            In Minutes, Not Hours
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Create professional landing pages with our advanced drag-and-drop builder.
            No coding required. Export to HTML, React, or JSON.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/builder">
              <Button size="lg" className="text-lg px-8">
                Start Building Free
                <Sparkles className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8">
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
            <p className="text-lg text-muted-foreground">Powerful features for modern landing pages</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <LayoutTemplate className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Drag & Drop Builder</CardTitle>
                <CardDescription>
                  Intuitive visual editor with real-time preview. Build pages by simply dragging components.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Premium Components</CardTitle>
                <CardDescription>
                  12+ professionally designed components including Hero, Pricing, Testimonials, and more.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Palette className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Full Customization</CardTitle>
                <CardDescription>
                  Customize colors, text, spacing, and styles. Make it truly yours with advanced options.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle>Live Preview</CardTitle>
                <CardDescription>
                  See changes instantly with responsive preview modes for desktop, tablet, and mobile.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                  <Download className="h-6 w-6 text-pink-600" />
                </div>
                <CardTitle>Multiple Export Options</CardTitle>
                <CardDescription>
                  Export your landing page as HTML, React components, or JSON configuration files.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <Code className="h-6 w-6 text-indigo-600" />
                </div>
                <CardTitle>Production Ready</CardTitle>
                <CardDescription>
                  Built with Next.js, React, and Tailwind CSS. Modern, fast, and SEO-friendly.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of developers and marketers who are building beautiful landing pages.
          </p>
          <Link href="/builder">
            <Button size="lg" className="text-lg px-12">
              Launch Builder Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-6 bg-white/80">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>Built with Next.js, React, and Tailwind CSS</p>
          <p className="mt-2">Perfect for Gumroad & CodeCanyon</p>
        </div>
      </footer>
    </div>
  );
}
