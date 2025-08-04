import { Metadata } from "next";
import { Sparkles, Heart, Users, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about AIFeetArt.com's mission to democratize AI-powered foot art creation and our vision for the future of digital creativity.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 text-sm text-gray-300 mb-8">
            <Heart className="h-4 w-4 mr-2 text-fuchsia-500" />
            Our Story
          </div>
          <h1 className="font-heading text-5xl lg:text-6xl font-semibold text-gray-200 mb-6">
            Revolutionizing
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-600">
              Digital Art Creation
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            At AIFeetArt.com, we believe that everyone deserves access to powerful creative tools. 
            Our mission is to democratize AI-powered art creation, making it accessible, 
            intuitive, and inspiring for artists and enthusiasts worldwide.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          <div className="bg-gray-800 rounded-2xl border border-gray-700 p-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 mb-6">
              <Target className="h-6 w-6 text-fuchsia-500" />
            </div>
            <h2 className="font-heading text-2xl font-semibold text-gray-200 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-400 leading-relaxed">
              To empower creators with cutting-edge AI technology that transforms imagination into 
              stunning visual art. We strive to break down barriers between artistic vision and 
              technical execution, making professional-quality art creation accessible to everyone.
            </p>
          </div>

          <div className="bg-gray-800 rounded-2xl border border-gray-700 p-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 mb-6">
              <Sparkles className="h-6 w-6 text-fuchsia-500" />
            </div>
            <h2 className="font-heading text-2xl font-semibold text-gray-200 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-400 leading-relaxed">
              To become the world's leading platform for AI-generated artistic content, 
              fostering a global community of creators who push the boundaries of digital art. 
              We envision a future where AI and human creativity work in perfect harmony.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-semibold text-gray-200 mb-4">
            Our Core Values
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 mb-6">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-gray-200 mb-3">
              Community First
            </h3>
            <p className="text-gray-400">
              We prioritize our users' needs and foster a supportive, 
              inclusive community of creators and art enthusiasts.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 mb-6">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-gray-200 mb-3">
              Innovation
            </h3>
            <p className="text-gray-400">
              We continuously push the boundaries of what's possible with AI, 
              delivering cutting-edge tools and features.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 mb-6">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h3 className="font-heading text-xl font-semibold text-gray-200 mb-3">
              Quality & Ethics
            </h3>
            <p className="text-gray-400">
              We maintain the highest standards in our technology while 
              ensuring responsible and ethical AI development.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gray-800 rounded-2xl border border-gray-700 p-12 text-center">
          <h2 className="font-heading text-3xl font-semibold text-gray-200 mb-4">
            Built by Creators, for Creators
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Our team combines deep expertise in artificial intelligence, 
            user experience design, and digital art to create tools that 
            truly understand and serve the creative process.
          </p>
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white font-medium">
            <Sparkles className="h-5 w-5 mr-2" />
            Join Our Creative Journey
          </div>
        </div>
      </div>
    </div>
  );
}