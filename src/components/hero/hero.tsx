"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle, Image as ImageIcon, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-[1.2fr,1fr] gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6">
            <h1 className="text-display font-bold text-shadow-heavy">
              Make your moments
              <br />
              <span className="text-white">majestic</span>
            </h1>
            
            <p className="text-body opacity-95 max-w-2xl">
              Book premium venues and rooms for weddings and celebrations. 
              Elegant spaces, modern amenities, and seamless planning — all in one place.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                asChild
                size="lg"
                className="btn-primary-gradient font-bold shadow-light hover:shadow-heavy transition-all duration-200 hover:-translate-y-1"
              >
                <Link href="https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20a%20mahal%2Froom">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Book on WhatsApp
                </Link>
              </Button>
              
              <Button 
                asChild
                size="lg"
                className="btn-secondary-gradient font-bold shadow-light hover:shadow-heavy transition-all duration-200 hover:-translate-y-1"
              >
                <Link href="/gallery">
                  <ImageIcon className="w-5 h-5 mr-2" />
                  View Gallery
                </Link>
              </Button>
              
              <Button 
                asChild
                size="lg"
                variant="outline"
                className="btn-ghost-glass font-bold shadow-light hover:shadow-heavy transition-all duration-200 hover:-translate-y-1"
              >
                <Link href="tel:+919876543210">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="glass-card p-4 rounded-card shadow-heavy">
              <div className="relative aspect-[4/3] rounded-image overflow-hidden">
                <Image
                  src="/images/placeholder.svg"
                  alt="Royal Mahal grand hall"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
