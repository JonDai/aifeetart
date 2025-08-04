import { Smartphone, Download, Star, Apple } from "lucide-react";
import { Button } from "@/components/atoms/Button";

interface AppPromoProps {
  variant?: "default" | "compact";
  className?: string;
}

export function AppPromo({ variant = "default", className = "" }: AppPromoProps) {
  const isCompact = variant === "compact";

  return (
    <div className={`bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 p-8 ${className}`}>
      <div className={`flex ${isCompact ? "flex-row items-center" : "flex-col lg:flex-row"} gap-6`}>
        {/* Icon/Visual */}
        <div className={`${isCompact ? "flex-shrink-0" : "flex-shrink-0 lg:w-1/3"}`}>
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Smartphone className="h-10 w-10 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              <Download className="h-3 w-3 text-white" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={`${isCompact ? "flex-1" : "flex-1 lg:w-2/3"}`}>
          <div className="mb-4">
            <h3 className={`font-heading ${isCompact ? "text-xl" : "text-2xl lg:text-3xl"} font-semibold text-gray-200 mb-2`}>
              Get the AIFeetArt Mobile App
            </h3>
            <p className={`text-gray-400 ${isCompact ? "text-sm" : "text-base lg:text-lg"}`}>
              Create stunning AI art on the go! Download our mobile app for iOS and Android to access powerful AI tools, 
              save your creations, and share with the community anywhere, anytime.
            </p>
          </div>

          {/* Features */}
          {!isCompact && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <div className="flex items-center text-sm text-gray-300">
                <Star className="h-4 w-4 text-yellow-500 mr-2" />
                Advanced AI Tools
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Star className="h-4 w-4 text-yellow-500 mr-2" />
                Cloud Sync
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Star className="h-4 w-4 text-yellow-500 mr-2" />
                Offline Mode
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Star className="h-4 w-4 text-yellow-500 mr-2" />
                Community Sharing
              </div>
            </div>
          )}

          {/* Download Buttons */}
          <div className={`flex ${isCompact ? "flex-col sm:flex-row" : "flex-col sm:flex-row"} gap-3`}>
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors duration-200 border border-gray-600"
            >
              <Apple className="h-5 w-5 mr-2" />
              <div className="text-left">
                <div className="text-xs text-gray-300">Download on the</div>
                <div className="text-sm font-semibold">App Store</div>
              </div>
            </a>
            
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors duration-200 border border-gray-600"
            >
              <div className="h-5 w-5 mr-2 bg-gradient-to-br from-green-400 to-blue-500 rounded flex items-center justify-center">
                <div className="text-xs font-bold text-white">▶</div>
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-300">Get it on</div>
                <div className="text-sm font-semibold">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Coming Soon Badge */}
      <div className="mt-6 pt-6 border-t border-gray-700">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 text-sm">
          <div className="w-2 h-2 bg-fuchsia-500 rounded-full mr-2 animate-pulse" />
          Coming Soon - Beta Testing Available
        </div>
      </div>
    </div>
  );
}