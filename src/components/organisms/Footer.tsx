import Link from "next/link";
import { Heart } from "lucide-react";
import { AppPromo } from "@/components/molecules/AppPromo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Contact Us", href: "/contact" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "AI Tools", href: "#coming-soon" },
    ],
  };

  return (
    <footer className="border-t border-gray-800 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 to-purple-600">
                <span className="text-sm font-bold text-white">AI</span>
              </div>
              <span className="font-heading text-xl font-semibold text-gray-200">
                AIFeetArt
              </span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-md">
              The premier AI-powered platform for creating stunning foot art. 
              Transform your creative vision into beautiful, artistic imagery.
            </p>
            
            {/* App Promo Section */}
            <AppPromo variant="compact" />
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-gray-200 mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-fuchsia-500 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-gray-200 mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-fuchsia-500 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} AIFeetArt.com. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center mt-2 md:mt-0">
              Made with <Heart className="h-4 w-4 mx-1 text-fuchsia-500" /> for art lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export { Footer };