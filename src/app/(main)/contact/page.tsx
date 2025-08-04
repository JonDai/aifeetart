"use client";

import { Metadata } from "next";
import { useState } from "react";
import { Mail, MessageSquare, Send, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { Textarea } from "@/components/atoms/Textarea";

// Note: This would normally be in a separate file, but including here for simplicity
// export const metadata: Metadata = {
//   title: "Contact Us",
//   description: "Get in touch with the AIFeetArt.com team. We're here to help with questions, support, and feedback.",
// };

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 text-sm text-gray-300 mb-8">
            <MessageSquare className="h-4 w-4 mr-2 text-fuchsia-500" />
            Get in Touch
          </div>
          <h1 className="font-heading text-5xl font-semibold text-gray-200 mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have questions about our AI art platform? Need support? 
            We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <div className="flex items-center mb-4">
                  <Mail className="h-6 w-6 text-fuchsia-500 mr-3" />
                  <h3 className="font-heading text-lg font-semibold text-gray-200">
                    Email Us
                  </h3>
                </div>
                <p className="text-gray-400 mb-2">General inquiries and support</p>
                <a 
                  href="mailto:hello@aifeetart.com" 
                  className="text-fuchsia-500 hover:text-fuchsia-400 font-medium"
                >
                  hello@aifeetart.com
                </a>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <div className="flex items-center mb-4">
                  <Clock className="h-6 w-6 text-fuchsia-500 mr-3" />
                  <h3 className="font-heading text-lg font-semibold text-gray-200">
                    Response Time
                  </h3>
                </div>
                <p className="text-gray-400">
                  We typically respond within 24 hours during business days.
                </p>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <div className="flex items-center mb-4">
                  <MapPin className="h-6 w-6 text-fuchsia-500 mr-3" />
                  <h3 className="font-heading text-lg font-semibold text-gray-200">
                    Location
                  </h3>
                </div>
                <p className="text-gray-400">
                  Based globally, serving creators worldwide with our AI-powered platform.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-8">
              <h2 className="font-heading text-2xl font-semibold text-gray-200 mb-6">
                Send us a Message
              </h2>
              
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
                    <Send className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-gray-200 mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-gray-400 mb-6">
                    Thank you for reaching out. We'll get back to you soon.
                  </p>
                  <Button 
                    variant="secondary" 
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                      Subject *
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us more about your inquiry, feedback, or how we can help..."
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={isSubmitting}
                    className="w-full md:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-semibold text-gray-200 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-400">
              Quick answers to common questions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
              <h3 className="font-heading text-lg font-semibold text-gray-200 mb-3">
                How does the AI art generation work?
              </h3>
              <p className="text-gray-400">
                Our platform uses advanced AI models to transform your text descriptions 
                into stunning visual art. Simply describe what you want to create, and 
                our AI will generate unique artwork based on your prompt.
              </p>
            </div>
            
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
              <h3 className="font-heading text-lg font-semibold text-gray-200 mb-3">
                Is there a free trial available?
              </h3>
              <p className="text-gray-400">
                Yes! We offer a free trial that allows you to explore our platform 
                and create your first AI-generated artworks. No credit card required 
                to get started.
              </p>
            </div>
            
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
              <h3 className="font-heading text-lg font-semibold text-gray-200 mb-3">
                Can I use the generated art commercially?
              </h3>
              <p className="text-gray-400">
                Yes, you retain full rights to the artwork you create on our platform. 
                You can use it for personal or commercial purposes according to our 
                terms of service.
              </p>
            </div>
            
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
              <h3 className="font-heading text-lg font-semibold text-gray-200 mb-3">
                What file formats are supported?
              </h3>
              <p className="text-gray-400">
                We support multiple high-quality formats including PNG, JPEG, and 
                high-resolution options for print. You can download your creations 
                in the format that best suits your needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}