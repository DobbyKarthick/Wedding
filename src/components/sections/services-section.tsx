"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Building2, Bed, Calendar } from "lucide-react";
import Image from "next/image";

const services = [
  {
    icon: Building2,
    title: "Luxury Mahal Booking",
    description: "Elegant palaces tailored for weddings, receptions, and grand celebrations. A royal canvas for your story.",
    image: "/images/placeholder.svg",
    gradient: "from-purple-500 to-purple-700",
  },
  {
    icon: Bed,
    title: "Premium Rooms & Suites",
    description: "From deluxe rooms to royal suites, enjoy comfort with a touch of royalty for you and your guests.",
    image: "/images/placeholder.svg",
    gradient: "from-purple-400 to-pink-500",
  },
  {
    icon: Calendar,
    title: "Event Planning",
    description: "Decor, catering, and seamless coordination — we craft immersive experiences you will cherish.",
    image: "/images/placeholder.svg",
    gradient: "from-pink-400 to-orange-400",
  },
];

export function ServicesSection() {
  return (
    <section className="py-section-y">
      <div className="container mx-auto px-4">
        <h2 className="text-h2 font-bold text-white text-center text-shadow-section mb-12">
          Our Services
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={service.title}>
              <Card className="glass-card border-white/35 hover:border-white/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-heavy">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Service Icon */}
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${service.gradient} flex items-center justify-center`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Service Image */}
                    <div className="relative aspect-[4/3] rounded-image overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    
                    {/* Service Content */}
                    <div className="space-y-3">
                      <h3 className="text-h3 font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="text-white/90 leading-relaxed">
                        {service.description}
                      </p>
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
