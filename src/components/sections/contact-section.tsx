"use client";

import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Phone, Mail } from "lucide-react";
import Link from "next/link";

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Instant responses for quick booking queries.",
    contact: "+91 98765 43210",
    href: "https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20a%20mahal%2Froom",
    gradient: "from-green-500 to-green-600",
  },
  {
    icon: Phone,
    title: "Call",
    description: "Talk to our booking team directly.",
    contact: "+91 98765 43210",
    href: "tel:+919876543210",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: Mail,
    title: "Email",
    description: "For detailed requirements and proposals.",
    contact: "bookings@royalmahal.example",
    href: "mailto:bookings@royalmahal.example",
    gradient: "from-purple-500 to-purple-600",
  },
];

export function ContactSection() {
  return (
    <section className="py-section-y">
      <div className="container mx-auto px-4">
        <h2 className="text-h2 font-bold text-white text-center text-shadow-section mb-12">
          Contact
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {contactMethods.map((method, index) => (
            <div key={method.title}>
              <Card className="glass-card border-white/35 hover:border-white/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-heavy">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Contact Icon */}
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${method.gradient} flex items-center justify-center`}>
                      <method.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Contact Content */}
                    <div className="space-y-3">
                      <h3 className="text-h3 font-bold text-white">
                        {method.title}
                      </h3>
                      <p className="text-white/90 leading-relaxed">
                        {method.description}
                      </p>
                      <Link 
                        href={method.href}
                        className="text-white font-bold hover:opacity-80 transition-opacity block"
                      >
                        {method.contact}
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
