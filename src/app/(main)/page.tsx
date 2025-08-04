import { Button } from "@/components/atoms/Button";
import { AppPromo } from "@/components/molecules/AppPromo";
import { Sparkles, Zap, Palette, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-900 to-purple-900/20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 text-sm text-gray-300">
                <Sparkles className="h-4 w-4 mr-2 text-fuchsia-500" />
                AI-Powered Creative Platform
              </div>
            </div>
            
            <h1 className="font-heading text-5xl lg:text-7xl font-semibold text-gray-200 mb-6 leading-tight">
              Transform Your Vision Into
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-600">
                Stunning Foot Art
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              The premier AI-powered platform for creating beautiful, artistic foot imagery. 
              Bring your creative vision to life with cutting-edge artificial intelligence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="xl" className="group">
                Start Creating
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="secondary" size="xl">
                View Gallery
              </Button>
            </div>
            
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 mb-4">
                  <Zap className="h-6 w-6 text-fuchsia-500" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-gray-200 mb-2">Lightning Fast</h3>
                <p className="text-gray-400 text-sm">Generate stunning art in seconds with our optimized AI models</p>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 mb-4">
                  <Palette className="h-6 w-6 text-fuchsia-500" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-gray-200 mb-2">Artistic Quality</h3>
                <p className="text-gray-400 text-sm">Professional-grade results with incredible detail and style</p>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 mb-4">
                  <Sparkles className="h-6 w-6 text-fuchsia-500" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-gray-200 mb-2">Easy to Use</h3>
                <p className="text-gray-400 text-sm">Simple prompts create complex, beautiful artistic compositions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Tools Coming Soon Section */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-semibold text-gray-200 mb-4">
              AI Creation Tools
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Powerful AI tools are coming soon to transform your creative process
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-2xl border border-gray-700 p-12 text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 mb-6 animate-pulse-glow">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h3 className="font-heading text-2xl font-semibold text-gray-200 mb-4">
              Advanced AI Generator
            </h3>
            <p className="text-gray-400 mb-8">
              Our cutting-edge AI art generation tool is in final development. 
              Soon you'll be able to create stunning foot art with simple text prompts.
            </p>
            <Button variant="secondary" size="lg">
              Notify Me When Ready
            </Button>
          </div>
        </div>
      </section>

      {/* App Promo Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AppPromo />
        </div>
      </section>

      {/* Featured Blog Posts Placeholder */}
      <section className="py-24 bg-gray-800/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-semibold text-gray-200 mb-4">
              Latest from Our Blog
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Discover tips, tutorials, and inspiration for your AI art journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden hover:border-fuchsia-500/50 transition-all duration-300 hover:-translate-y-1">
                <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Blog Post Image</span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-gray-200 mb-2">
                    Blog Post Title {i}
                  </h3>
                  <p className="text-gray-400 mb-4">
                    A preview of an upcoming blog post about AI art creation and techniques...
                  </p>
                  <Link href="/blog" className="text-fuchsia-500 hover:text-fuchsia-400 font-medium text-sm">
                    Read More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/blog">View All Posts</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
