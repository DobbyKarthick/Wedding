"use client";

import { useState } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/common/footer";
import { WhatsAppButton } from "@/components/common/whatsapp-button";

export default function HomePage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const galleryImages = [
    {
      id: 1,
      title: "Grand Wedding Hall",
      description: "Our magnificent wedding hall with royal decorations and elegant lighting",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop&crop=center"
    },
    {
      id: 2,
      title: "Luxury Reception Area",
      description: "Spacious reception hall with modern design and flexible seating",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop&crop=center"
    },
    {
      id: 3,
      title: "Elegant Banquet Hall",
      description: "Beautiful banquet hall perfect for grand celebrations",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop&crop=center"
    },
    {
      id: 4,
      title: "Outdoor Garden Venue",
      description: "Stunning outdoor garden perfect for intimate ceremonies",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop&crop=center"
    },
    {
      id: 5,
      title: "Premium Suite Interior",
      description: "Luxury suite with modern amenities and stunning views",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop&crop=center"
    },
    {
      id: 6,
      title: "Wedding Decoration",
      description: "Beautiful floral arrangements and elegant decorations",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop&crop=center"
    }
  ];

  const closeModal = () => setSelectedImage(null);

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        {/* Hero Section with High-Quality Background Image */}
        <section style={{ 
          padding: '8rem 0', 
          background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&h=1080&fit=crop&crop=center")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          position: 'relative'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
            <div style={{ textAlign: 'center', color: 'white' }}>
              <h1 style={{ 
                fontSize: 'clamp(2.5rem, 5vw, 5rem)', 
                fontWeight: 'bold', 
                marginBottom: '1.5rem', 
                textShadow: '0 4px 8px rgba(0,0,0,0.5)',
                color: 'white',
                lineHeight: '1.2'
              }}>
                Make your moments
                <br />
                <span style={{ color: '#4edcc4' }}>majestic</span>
              </h1>
              
              <p style={{ 
                fontSize: '1.25rem', 
                opacity: 0.95, 
                maxWidth: '42rem', 
                margin: '0 auto 2rem', 
                lineHeight: '1.6',
                color: 'white',
                textShadow: '0 2px 4px rgba(0,0,0,0.5)'
              }}>
                Book premium venues and rooms for weddings and celebrations. 
                Elegant spaces, modern amenities, and seamless planning — all in one place.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', marginTop: '2.5rem' }}>
                <a 
                  href="https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20booking%20a%20Mahal."
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ 
                    background: 'linear-gradient(135deg, #4edcc4, #25d366)', 
                    color: 'white', 
                    padding: '1rem 2.5rem', 
                    borderRadius: '9999px', 
                    fontWeight: 'bold', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)', 
                    transition: 'all 0.3s ease', 
                    border: 'none', 
                    cursor: 'pointer',
                    textDecoration: 'none',
                    display: 'inline-block'
                  }}
                >
                  Book Your Mahal Now
                </a>
                <a 
                  href="/gallery"
                  style={{ 
                    background: 'rgba(255,255,255,0.2)', 
                    backdropFilter: 'blur(10px)', 
                    color: 'white', 
                    padding: '1rem 2.5rem', 
                    borderRadius: '9999px', 
                    fontWeight: 'bold', 
                    border: '1px solid rgba(255,255,255,0.3)', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)', 
                    transition: 'all 0.3s ease', 
                    cursor: 'pointer',
                    textDecoration: 'none',
                    display: 'inline-block'
                  }}
                >
                  Explore Gallery
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section style={{ padding: '6rem 0', background: 'transparent' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ 
                fontSize: 'clamp(2rem, 4vw, 3.5rem)', 
                fontWeight: 'bold', 
                color: '#1a202c', 
                marginBottom: '1rem',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                Our Premium Services
              </h2>
              <p style={{ 
                fontSize: '1.25rem', 
                color: '#4a5568', 
                maxWidth: '42rem', 
                margin: '0 auto', 
                lineHeight: '1.6'
              }}>
                From grand wedding halls to intimate garden ceremonies, we provide everything you need for your special day.
              </p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div className="service-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
                <div style={{ 
                  width: '5rem', 
                  height: '5rem', 
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(102, 126, 234, 0.05))', 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  margin: '0 auto 1.5rem',
                  fontSize: '2.5rem'
                }}>
                  🏛️
                </div>
                <h3 style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: 'bold', 
                  color: '#1a202c', 
                  marginBottom: '1rem',
                  textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                }}>
                  Wedding Venues
                </h3>
                <p style={{ 
                  color: '#4a5568', 
                  lineHeight: '1.6', 
                  marginBottom: '1.5rem',
                  fontSize: '1rem'
                }}>
                  Grand halls, elegant reception areas, and beautiful outdoor spaces perfect for your special day.
                </p>
                <a 
                  href="/facilities"
                  style={{ 
                    background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                    color: 'white', 
                    padding: '0.75rem 1.5rem', 
                    borderRadius: '9999px', 
                    fontWeight: 'bold', 
                    textDecoration: 'none',
                    display: 'inline-block',
                    fontSize: '0.9rem'
                  }}
                >
                  View Venues
                </a>
              </div>
              
              <div className="service-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
                <div style={{ 
                  width: '5rem', 
                  height: '5rem', 
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(102, 126, 234, 0.05))', 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  margin: '0 auto 1.5rem',
                  fontSize: '2.5rem'
                }}>
                  🛏️
                </div>
                <h3 style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: 'bold', 
                  color: '#1a202c', 
                  marginBottom: '1rem',
                  textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                }}>
                  Luxury Rooms
                </h3>
                <p style={{ 
                  color: '#4a5568', 
                  lineHeight: '1.6', 
                  marginBottom: '1.5rem',
                  fontSize: '1rem'
                }}>
                  Premium accommodations with modern amenities, perfect for guests and special occasions.
                </p>
                <a 
                  href="/rooms"
                  style={{ 
                    background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                    color: 'white', 
                    padding: '0.75rem 1.5rem', 
                    borderRadius: '9999px', 
                    fontWeight: 'bold', 
                    textDecoration: 'none',
                    display: 'inline-block',
                    fontSize: '0.9rem'
                  }}
                >
                  View Rooms
                </a>
              </div>
              
              <div className="service-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
                <div style={{ 
                  width: '5rem', 
                  height: '5rem', 
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(102, 126, 234, 0.05))', 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  margin: '0 auto 1.5rem',
                  fontSize: '2.5rem'
                }}>
                  🎉
                </div>
                <h3 style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: 'bold', 
                  color: '#1a202c', 
                  marginBottom: '1rem',
                  textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                }}>
                  Event Packages
                </h3>
                <p style={{ 
                  color: '#4a5568', 
                  lineHeight: '1.6', 
                  marginBottom: '1.5rem',
                  fontSize: '1rem'
                }}>
                  Comprehensive packages including catering, decoration, and professional event management.
                </p>
                <a 
                  href="/packages"
                  style={{ 
                    background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                    color: 'white', 
                    padding: '0.75rem 1.5rem', 
                    borderRadius: '9999px', 
                    fontWeight: 'bold', 
                    textDecoration: 'none',
                    display: 'inline-block',
                    fontSize: '0.9rem'
                  }}
                >
                  View Packages
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Gallery Section */}
        <section style={{ padding: '6rem 0', background: 'transparent' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ 
                fontSize: 'clamp(2rem, 4vw, 3.5rem)', 
                fontWeight: 'bold', 
                color: '#1a202c', 
                marginBottom: '1rem',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                Featured Gallery
              </h2>
              <p style={{ 
                fontSize: '1.25rem', 
                color: '#4a5568', 
                maxWidth: '42rem', 
                margin: '0 auto', 
                lineHeight: '1.6'
              }}>
                Explore our beautiful venues and see why couples choose us for their special day.
              </p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {galleryImages.map((item) => (
                <div 
                  key={item.id}
                  className="gallery-card"
                  style={{ 
                    padding: '0',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: '1rem'
                  }}
                  onClick={() => setSelectedImage(item.id)}
                >
                  <div style={{ 
                    width: '100%', 
                    height: '250px', 
                    background: `url(${item.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative'
                  }}>
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                      padding: '2rem',
                      color: 'white'
                    }}>
                      <h3 style={{ 
                        fontSize: '1.25rem', 
                        fontWeight: 'bold', 
                        marginBottom: '0.5rem',
                        color: 'white'
                      }}>
                        {item.title}
                      </h3>
                      <p style={{ 
                        color: 'rgba(255,255,255,0.9)', 
                        fontSize: '0.9rem',
                        lineHeight: '1.4'
                      }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <a 
                href="/gallery"
                style={{ 
                  background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                  color: 'white', 
                  padding: '1rem 2.5rem', 
                  borderRadius: '9999px', 
                  fontWeight: 'bold', 
                  textDecoration: 'none',
                  display: 'inline-block',
                  fontSize: '1.1rem'
                }}
              >
                View Full Gallery
              </a>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section style={{ padding: '6rem 0', background: 'transparent' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
            <div className="service-card" style={{ 
              padding: '4rem', 
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(102, 126, 234, 0.05))'
            }}>
              <h2 style={{ 
                fontSize: 'clamp(2rem, 4vw, 3.5rem)', 
                fontWeight: 'bold', 
                color: '#1a202c', 
                marginBottom: '1rem',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                Ready to Book Your Event?
              </h2>
              <p style={{ 
                fontSize: '1.25rem', 
                color: '#4a5568', 
                marginBottom: '2.5rem', 
                lineHeight: '1.6'
              }}>
                Contact us today to discuss your requirements and start planning your perfect celebration.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem' }}>
                <a 
                  href="https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20booking%20a%20Mahal."
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ 
                    background: 'linear-gradient(135deg, #4edcc4, #25d366)', 
                    color: 'white', 
                    padding: '1rem 2.5rem', 
                    borderRadius: '9999px', 
                    fontWeight: 'bold', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)', 
                    transition: 'all 0.3s ease', 
                    border: 'none', 
                    cursor: 'pointer',
                    textDecoration: 'none',
                    display: 'inline-block'
                  }}
                >
                  💬 Book on WhatsApp
                </a>
                <a 
                  href="/contact"
                  style={{ 
                    background: 'rgba(102, 126, 234, 0.1)', 
                    color: '#667eea', 
                    padding: '1rem 2.5rem', 
                    borderRadius: '9999px', 
                    fontWeight: 'bold', 
                    border: '1px solid rgba(102, 126, 234, 0.3)', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)', 
                    transition: 'all 0.3s ease', 
                    cursor: 'pointer',
                    textDecoration: 'none',
                    display: 'inline-block'
                  }}
                >
                  📞 Contact Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Gallery Modal */}
      {selectedImage && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '2rem'
          }}
          onClick={closeModal}
        >
          <div 
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.9))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(102, 126, 234, 0.2)',
              borderRadius: '1rem',
              padding: '2rem',
              maxWidth: '600px',
              width: '100%',
              textAlign: 'center',
              position: 'relative',
              maxHeight: '90vh',
              overflow: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'rgba(102, 126, 234, 0.1)',
                border: 'none',
                borderRadius: '50%',
                width: '2rem',
                height: '2rem',
                color: '#667eea',
                cursor: 'pointer',
                fontSize: '1.2rem'
              }}
            >
              ✕
            </button>
            
            {(() => {
              const item = galleryImages.find(img => img.id === selectedImage);
              if (!item) return null;
              
              return (
                <>
                  <div style={{ 
                    width: '100%', 
                    height: '300px', 
                    background: `url(${item.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: '0.5rem',
                    marginBottom: '1.5rem'
                  }} />
                  
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1a202c', marginBottom: '0.5rem' }}>
                    {item.title}
                  </h2>
                  
                  <p style={{ color: '#4a5568', lineHeight: '1.6', marginBottom: '2rem' }}>
                    {item.description}
                  </p>
                  
                  <div style={{ textAlign: 'center' }}>
                    <a 
                      href={`https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20${item.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ 
                        background: 'linear-gradient(135deg, #4edcc4, #25d366)', 
                        color: 'white', 
                        padding: '1rem 2rem', 
                        borderRadius: '9999px', 
                        fontWeight: 'bold', 
                        boxShadow: '0 10px 30px rgba(0,0,0,0.2)', 
                        transition: 'all 0.3s ease', 
                        border: 'none', 
                        cursor: 'pointer',
                        textDecoration: 'none',
                        display: 'inline-block'
                      }}
                    >
                      💬 Book This Venue
                    </a>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      <Footer />
      <WhatsAppButton />
    </>
  );
}
