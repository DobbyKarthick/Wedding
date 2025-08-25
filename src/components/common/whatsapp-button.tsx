"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";

export function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20a%20mahal%2Froom"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-white font-bold hover:-translate-y-1 transition-transform duration-200"
      style={{
        position: 'fixed',
        bottom: '1.5rem',
        right: '1.5rem',
        zIndex: 50,
        width: '3.5rem',
        height: '3.5rem',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
        background: 'linear-gradient(135deg, #7fffd4, #25d366)',
        boxShadow: '0 20px 40px rgba(37, 211, 102, 0.45), inset 0 3px 0 rgba(255,255,255,0.6)',
        animation: 'pulse-custom 2.4s infinite',
        textDecoration: 'none',
        transition: 'transform 0.2s'
      }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </Link>
  );
}
