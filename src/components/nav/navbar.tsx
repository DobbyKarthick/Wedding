"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/facilities", label: "Facilities" },
  { href: "/rooms", label: "Rooms" },
  { href: "/packages", label: "Packages" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header 
      style={{ 
        position: 'sticky', 
        top: 0, 
        zIndex: 50,
        backdropFilter: 'blur(20px)',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7))',
        borderBottom: '1px solid rgba(102, 126, 234, 0.2)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        width: '100%'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0' }}>
          {/* Brand */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <div 
              style={{ 
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.75rem',
                fontWeight: 'bold',
                background: 'linear-gradient(90deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
              }}
            >
              Sri Abirami Mahal
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{ 
                  color: '#4a5568', 
                  fontWeight: '600', 
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  textShadow: '0 1px 2px rgba(0,0,0,0.05)',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.5rem',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(102, 126, 234, 0.1)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.color = '#667eea';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.color = '#4a5568';
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link 
              href="/book"
              style={{
                background: 'linear-gradient(135deg, #4edcc4, #25d366)',
                color: '#052216',
                fontWeight: '600',
                border: 'none',
                borderRadius: '9999px',
                padding: '0.75rem 2rem',
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'inline-block',
                boxShadow: '0 4px 15px rgba(78, 220, 196, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(78, 220, 196, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(78, 220, 196, 0.3)';
              }}
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile Navigation */}
          <div style={{ display: 'none' }}>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <button
                  style={{
                    color: '#667eea',
                    background: 'rgba(102, 126, 234, 0.1)',
                    border: '1px solid rgba(102, 126, 234, 0.3)',
                    borderRadius: '0.5rem',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Menu style={{ width: '1.5rem', height: '1.5rem' }} />
                </button>
              </SheetTrigger>
              <SheetContent 
                side="right" 
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.9))',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(102, 126, 234, 0.2)',
                  borderLeft: '1px solid rgba(102, 126, 234, 0.2)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      style={{ 
                        color: '#4a5568', 
                        fontWeight: '600', 
                        fontSize: '1.125rem',
                        transition: 'all 0.3s ease',
                        textDecoration: 'none',
                        padding: '0.75rem 1rem',
                        borderRadius: '0.5rem',
                        textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                      }}
                      onClick={() => setIsOpen(false)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(102, 126, 234, 0.1)';
                        e.currentTarget.style.color = '#667eea';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = '#4a5568';
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link 
                    href="/book"
                    style={{
                      background: 'linear-gradient(135deg, #4edcc4, #25d366)',
                      color: '#052216',
                      fontWeight: '600',
                      border: 'none',
                      borderRadius: '9999px',
                      padding: '0.75rem 2rem',
                      cursor: 'pointer',
                      marginTop: '1rem',
                      textDecoration: 'none',
                      display: 'inline-block',
                      boxShadow: '0 4px 15px rgba(78, 220, 196, 0.3)',
                      textAlign: 'center'
                    }}
                    onClick={() => setIsOpen(false)}
                  >
                    Book Now
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
