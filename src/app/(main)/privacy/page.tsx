import { Metadata } from "next";
import { Shield, Eye, Lock, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "AIFeetArt.com Privacy Policy - Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  const lastUpdated = "January 1, 2025";

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 text-sm text-gray-300 mb-8">
            <Shield className="h-4 w-4 mr-2 text-fuchsia-500" />
            Legal Document
          </div>
          <h1 className="font-heading text-5xl font-semibold text-gray-200 mb-6">
            Privacy Policy
          </h1>
          <p className="text-gray-400 text-lg">
            Last updated: {lastUpdated}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-invert prose-lg max-w-none">
          <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 mb-8">
            <div className="flex items-center mb-4">
              <Eye className="h-6 w-6 text-fuchsia-500 mr-3" />
              <h2 className="font-heading text-2xl font-semibold text-gray-200 m-0">
                Information We Collect
              </h2>
            </div>
            <div className="text-gray-400 space-y-4">
              <p>
                At AIFeetArt.com, we collect information to provide you with the best possible 
                service and user experience. This includes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Account information (email address, username, profile details)</li>
                <li>AI art generation prompts and created content</li>
                <li>Usage analytics and website interaction data</li>
                <li>Device information and browser details</li>
                <li>Payment information (processed securely through third-party providers)</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 mb-8">
            <div className="flex items-center mb-4">
              <Users className="h-6 w-6 text-fuchsia-500 mr-3" />
              <h2 className="font-heading text-2xl font-semibold text-gray-200 m-0">
                How We Use Your Information
              </h2>
            </div>
            <div className="text-gray-400 space-y-4">
              <p>
                We use the collected information for the following purposes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Providing and improving our AI art generation services</li>
                <li>Personalizing your user experience and content recommendations</li>
                <li>Communicating with you about updates, features, and support</li>
                <li>Analyzing usage patterns to enhance platform performance</li>
                <li>Ensuring platform security and preventing fraud</li>
                <li>Complying with legal obligations and protecting our rights</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 mb-8">
            <div className="flex items-center mb-4">
              <Lock className="h-6 w-6 text-fuchsia-500 mr-3" />
              <h2 className="font-heading text-2xl font-semibold text-gray-200 m-0">
                Data Protection & Security
              </h2>
            </div>
            <div className="text-gray-400 space-y-4">
              <p>
                We implement industry-standard security measures to protect your personal information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Encryption of data in transit and at rest</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Limited access to personal data on a need-to-know basis</li>
                <li>Secure payment processing through certified providers</li>
                <li>Regular backups and disaster recovery procedures</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 mb-8">
            <h2 className="font-heading text-2xl font-semibold text-gray-200 mb-4">
              Third-Party Services
            </h2>
            <div className="text-gray-400 space-y-4">
              <p>
                Our platform integrates with third-party services to enhance functionality:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Analytics:</strong> We use analytics services to understand user behavior and improve our platform</li>
                <li><strong>Payment Processing:</strong> Secure payment handling through certified payment processors</li>
                <li><strong>AI Services:</strong> Integration with AI model providers for art generation capabilities</li>
                <li><strong>Cloud Storage:</strong> Secure cloud storage for user-generated content and backups</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 mb-8">
            <h2 className="font-heading text-2xl font-semibold text-gray-200 mb-4">
              Your Rights & Choices
            </h2>
            <div className="text-gray-400 space-y-4">
              <p>
                You have the following rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
                <li><strong>Correction:</strong> Update or correct inaccurate personal information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal data (subject to legal requirements)</li>
                <li><strong>Portability:</strong> Receive your data in a structured, machine-readable format</li>
                <li><strong>Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 mb-8">
            <h2 className="font-heading text-2xl font-semibold text-gray-200 mb-4">
              Cookies & Tracking
            </h2>
            <div className="text-gray-400 space-y-4">
              <p>
                We use cookies and similar technologies to enhance your browsing experience:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Essential Cookies:</strong> Required for basic website functionality</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how you use our website</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
              </ul>
              <p>
                You can control cookie settings through your browser preferences.
              </p>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl border border-gray-700 p-8">
            <h2 className="font-heading text-2xl font-semibold text-gray-200 mb-4">
              Contact Us
            </h2>
            <div className="text-gray-400 space-y-4">
              <p>
                If you have any questions about this Privacy Policy or our data practices, 
                please contact us:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Email: privacy@aifeetart.com</li>
                <li>Website: <a href="/contact" className="text-fuchsia-500 hover:text-fuchsia-400">Contact Form</a></li>
                <li>Address: [Company Address]</li>
              </ul>
              <p className="text-sm text-gray-500 mt-6">
                This Privacy Policy may be updated from time to time. We will notify you of any 
                significant changes by posting the new Privacy Policy on this page and updating 
                the "Last updated" date.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}