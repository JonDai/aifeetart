import { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/atoms/Button";

export const metadata: Metadata = {
  title: "Blog",
  description: "Discover the latest insights, tutorials, and inspiration for AI-powered art creation on the AIFeetArt.com blog.",
};

// Placeholder blog posts data
const blogPosts = [
  {
    id: 1,
    title: "Getting Started with AI Art Generation",
    excerpt: "Learn the fundamentals of creating stunning AI-generated artwork with our comprehensive beginner's guide.",
    date: "2025-01-15",
    readTime: "5 min read",
    category: "Tutorial",
    slug: "getting-started-ai-art",
  },
  {
    id: 2,
    title: "Advanced Prompting Techniques for Better Results",
    excerpt: "Master the art of prompt engineering to create more precise and beautiful AI-generated images.",
    date: "2025-01-10",
    readTime: "8 min read",
    category: "Advanced",
    slug: "advanced-prompting-techniques",
  },
  {
    id: 3,
    title: "The Future of AI in Digital Art",
    excerpt: "Explore how artificial intelligence is revolutionizing the creative industry and what it means for artists.",
    date: "2025-01-05",
    readTime: "6 min read",
    category: "Industry",
    slug: "future-ai-digital-art",
  },
  {
    id: 4,
    title: "Color Theory in AI-Generated Art",
    excerpt: "Understanding how to use color effectively in your AI art prompts to create more visually appealing results.",
    date: "2024-12-28",
    readTime: "7 min read",
    category: "Design",
    slug: "color-theory-ai-art",
  },
  {
    id: 5,
    title: "Building Your AI Art Portfolio",
    excerpt: "Tips and strategies for curating and presenting your AI-generated artwork in a professional portfolio.",
    date: "2024-12-20",
    readTime: "4 min read",
    category: "Career",
    slug: "building-ai-art-portfolio",
  },
  {
    id: 6,
    title: "Ethical Considerations in AI Art Creation",
    excerpt: "A thoughtful discussion on the ethical implications of AI-generated art and responsible creation practices.",
    date: "2024-12-15",
    readTime: "9 min read",
    category: "Ethics",
    slug: "ethical-ai-art-creation",
  },
];

const categories = ["All", "Tutorial", "Advanced", "Industry", "Design", "Career", "Ethics"];

export default function BlogPage() {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      Tutorial: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      Advanced: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      Industry: "bg-green-500/10 text-green-400 border-green-500/20",
      Design: "bg-pink-500/10 text-pink-400 border-pink-500/20",
      Career: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      Ethics: "bg-red-500/10 text-red-400 border-red-500/20",
    };
    return colors[category] || "bg-gray-500/10 text-gray-400 border-gray-500/20";
  };

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 text-sm text-gray-300 mb-8">
            <BookOpen className="h-4 w-4 mr-2 text-fuchsia-500" />
            Knowledge Hub
          </div>
          <h1 className="font-heading text-5xl font-semibold text-gray-200 mb-6">
            AI Art Blog
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover insights, tutorials, and inspiration for your AI art journey. 
            Learn from experts and stay updated with the latest trends.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                category === "All"
                  ? "bg-fuchsia-500 text-white"
                  : "bg-gray-800 text-gray-400 hover:text-gray-200 hover:bg-gray-700 border border-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden hover:border-fuchsia-500/50 transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Placeholder Image */}
              <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <BookOpen className="h-12 w-12 text-gray-500 group-hover:text-fuchsia-400 transition-colors duration-300" />
              </div>
              
              <div className="p-6">
                {/* Category Badge */}
                <div className="mb-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getCategoryColor(post.category)}`}>
                    {post.category}
                  </span>
                </div>
                
                {/* Title */}
                <h2 className="font-heading text-xl font-semibold text-gray-200 mb-3 group-hover:text-fuchsia-400 transition-colors duration-200">
                  {post.title}
                </h2>
                
                {/* Excerpt */}
                <p className="text-gray-400 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                {/* Meta Information */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {formatDate(post.date)}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {post.readTime}
                  </div>
                </div>
                
                {/* Read More Link */}
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-fuchsia-500 hover:text-fuchsia-400 font-medium text-sm group/link"
                >
                  Read More
                  <ArrowRight className="ml-1 h-4 w-4 group-hover/link:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gray-800 rounded-2xl border border-gray-700 p-12 text-center">
          <h2 className="font-heading text-3xl font-semibold text-gray-200 mb-4">
            Stay Updated
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and never miss the latest AI art tutorials, 
            tips, and industry insights delivered straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 h-12 px-4 rounded-lg bg-gray-700 border border-gray-600 text-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
            />
            <Button size="lg">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}