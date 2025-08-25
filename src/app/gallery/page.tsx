"use client";

import { useState } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/common/footer";
import { WhatsAppButton } from "@/components/common/whatsapp-button";

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const galleryItems = [
    {
      id: 1,
      title: "Grand Wedding Hall",
      category: "Venues",
      image: "🏛️",
      description: "Our magnificent wedding hall with royal decorations and elegant lighting. Perfect for grand celebrations with capacity for 500+ guests.",
      features: ["High ceilings", "Royal decorations", "Professional lighting", "Spacious layout"]
    },
    {
      id: 2,
      title: "Luxury Suite Interior",
      category: "Rooms",
      image: "🛏️",
      description: "Premium suite featuring modern amenities, luxury furnishings, and stunning city views. Perfect for VIP guests and special occasions.",
      features: ["King-size bed", "Luxury bathroom", "City view", "Butler service"]
    },
    {
      id: 3,
      title: "Wedding Decoration",
      category: "Decor",
      image: "🌸",
      description: "Beautiful floral arrangements and elegant decorations that transform any space into a magical wedding venue.",
      features: ["Fresh flowers", "Elegant lighting", "Custom themes", "Professional setup"]
    },
    {
      id: 4,
      title: "Reception Area",
      category: "Venues",
      image: "🎉",
      description: "Spacious reception hall with modern design and flexible seating arrangements. Ideal for celebrations and gatherings.",
      features: ["Modern design", "Flexible seating", "Dance floor", "Audio system"]
    },
    {
      id: 5,
      title: "Deluxe Room",
      category: "Rooms",
      image: "🛏️",
      description: "Comfortable and modern room with all essential amenities for a pleasant stay. Perfect for business and leisure travelers.",
      features: ["Queen bed", "Modern bathroom", "Work desk", "Free WiFi"]
    },
    {
      id: 6,
      title: "Catering Setup",
      category: "Food",
      image: "🍽️",
      description: "Professional catering setup with gourmet cuisine and elegant presentation. Multiple cuisines available for all preferences.",
      features: ["Gourmet cuisine", "Multiple cuisines", "Professional service", "Elegant presentation"]
    },
    {
      id: 7,
      title: "Garden Ceremony",
      category: "Venues",
      image: "🌺",
      description: "Beautiful outdoor garden perfect for intimate ceremonies and romantic celebrations surrounded by nature.",
      features: ["Natural beauty", "Garden seating", "Perfect lighting", "Intimate setting"]
    },
    {
      id: 8,
      title: "Conference Room",
      category: "Venues",
      image: "💼",
      description: "Professional conference room equipped with modern technology for business meetings and corporate events.",
      features: ["Modern technology", "Professional setup", "Audio-visual equipment", "Business amenities"]
    },
    {
      id: 9,
      title: "Family Room",
      category: "Rooms",
      image: "🏠",
      description: "Spacious family accommodation with separate living area and kitchenette. Perfect for families and group stays.",
      features: ["Multiple bedrooms", "Living room", "Kitchenette", "Family-friendly"]
    },
    {
      id: 10,
      title: "Premium Catering",
      category: "Food",
      image: "🍽️",
      description: "Premium catering service with gourmet dishes, professional chefs, and elegant table settings.",
      features: ["Gourmet dishes", "Professional chefs", "Elegant settings", "Custom menus"]
    },
    {
      id: 11,
      title: "Wedding Reception",
      category: "Venues",
      image: "🎊",
      description: "Elegant wedding reception setup with beautiful decorations, perfect lighting, and spacious dance floor.",
      features: ["Beautiful decorations", "Perfect lighting", "Dance floor", "Spacious layout"]
    },
    {
      id: 12,
      title: "Executive Suite",
      category: "Rooms",
      image: "💼",
      description: "Executive suite designed for business travelers with dedicated workspace and premium amenities.",
      features: ["Dedicated workspace", "Premium amenities", "Business center", "Concierge service"]
    }
  ];

  const filters = ["All", "Venues", "Rooms", "Decor", "Food"];

  const filteredItems = activeFilter === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  const closeModal = () => setSelectedImage(null);

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <section style={{ 
          padding: '6rem 0', 
          background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&h=1080&fit=crop&crop=center")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
            <div style={{ textAlign: 'center', color: 'white' }}>
              <h1 style={{ 
                fontSize: 'clamp(2rem, 4vw, 4rem)', 
                fontWeight: 'bold', 
                marginBottom: '1rem', 
                textShadow: '0 4px 8px rgba(0,0,0,0.5)',
                color: 'white'
              }}>
                Our Gallery
              </h1>
              <p style={{ 
                fontSize: '1.25rem', 
                opacity: 0.9, 
                maxWidth: '42rem', 
                margin: '0 auto', 
                lineHeight: '1.6',
                color: 'white',
                textShadow: '0 2px 4px rgba(0,0,0,0.5)'
              }}>
                Explore our beautiful venues, luxurious rooms, and stunning decorations through our photo gallery.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section style={{ padding: '2rem 0', background: 'transparent' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              justifyContent: 'center', 
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  style={{
                    background: activeFilter === filter 
                      ? 'linear-gradient(135deg, #667eea, #764ba2)' 
                      : 'rgba(102, 126, 234, 0.1)',
                    color: activeFilter === filter ? 'white' : '#667eea',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '9999px',
                    fontWeight: 'bold',
                    border: activeFilter === filter ? 'none' : '1px solid rgba(102, 126, 234, 0.3)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontSize: '1rem'
                  }}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section style={{ padding: '2rem 0', background: 'transparent' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {filteredItems.map((item) => (
                <div 
                  key={item.id}
                  className="gallery-card"
                  style={{ 
                    padding: '2rem',
                    cursor: 'pointer',
                    position: 'relative',
                    textAlign: 'center'
                  }}
                  onClick={() => setSelectedImage(item.id)}
                >
                  <div style={{ 
                    width: '6rem', 
                    height: '6rem', 
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(102, 126, 234, 0.05))', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    margin: '0 auto 1.5rem',
                    fontSize: '3rem'
                  }}>
                    {item.image}
                  </div>
                  
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: 'bold', 
                    color: '#1a202c', 
                    marginBottom: '0.5rem',
                    textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}>
                    {item.title}
                  </h3>
                  
                  <span style={{ 
                    background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                    color: 'white', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '9999px', 
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    marginBottom: '1rem',
                    display: 'inline-block'
                  }}>
                    {item.category}
                  </span>
                  
                  <p style={{ 
                    color: '#4a5568', 
                    lineHeight: '1.6', 
                    marginBottom: '1.5rem',
                    fontSize: '1rem'
                  }}>
                    {item.description}
                  </p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                    {item.features.slice(0, 3).map((feature, index) => (
                      <span key={index} style={{ 
                        background: 'rgba(102, 126, 234, 0.1)', 
                        color: '#667eea', 
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '0.25rem', 
                        fontSize: '0.8rem',
                        fontWeight: '500'
                      }}>
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <div style={{ 
                    marginTop: '1.5rem',
                    color: '#667eea',
                    fontWeight: 'bold',
                    fontSize: '0.9rem'
                  }}>
                    Click to view details
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{ padding: '4rem 0', background: 'transparent' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
            <div className="service-card" style={{ 
              padding: '3rem', 
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(102, 126, 234, 0.05))'
            }}>
              <h2 style={{ 
                fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', 
                fontWeight: 'bold', 
                color: '#1a202c', 
                marginBottom: '1rem',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                Ready to Book Your Event?
              </h2>
              <p style={{ 
                color: '#4a5568', 
                marginBottom: '2rem', 
                fontSize: '1.1rem',
                lineHeight: '1.6'
              }}>
                Contact us to discuss your requirements and book your perfect venue for your special day.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                <a 
                  href="https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20a%20venue%20for%20my%20event"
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
                  💬 Book on WhatsApp
                </a>
                <a 
                  href="/contact"
                  style={{ 
                    background: 'rgba(102, 126, 234, 0.1)', 
                    color: '#667eea', 
                    padding: '1rem 2rem', 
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
              const item = galleryItems.find(img => img.id === selectedImage);
              if (!item) return null;
              
              return (
                <>
                  <div style={{ 
                    width: '8rem', 
                    height: '8rem', 
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(102, 126, 234, 0.05))', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    margin: '0 auto 1.5rem',
                    fontSize: '4rem'
                  }}>
                    {item.image}
                  </div>
                  
                  <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a202c', marginBottom: '0.5rem' }}>
                    {item.title}
                  </h2>
                  
                  <span style={{ 
                    background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                    color: 'white', 
                    padding: '0.5rem 1rem', 
                    borderRadius: '9999px', 
                    fontSize: '0.9rem',
                    fontWeight: 'bold',
                    marginBottom: '1rem',
                    display: 'inline-block'
                  }}>
                    {item.category}
                  </span>
                  
                  <p style={{ color: '#4a5568', lineHeight: '1.6', marginBottom: '2rem', fontSize: '1.1rem' }}>
                    {item.description}
                  </p>
                  
                  <div style={{ marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1a202c', marginBottom: '1rem' }}>
                      Features
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.5rem' }}>
                      {item.features.map((feature, index) => (
                        <div key={index} style={{ 
                          color: '#4a5568', 
                          fontSize: '0.9rem',
                          paddingLeft: '1rem',
                          position: 'relative'
                        }}>
                          <span style={{ 
                            position: 'absolute', 
                            left: 0, 
                            color: '#667eea' 
                          }}>•</span>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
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
