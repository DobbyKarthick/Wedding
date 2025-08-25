"use client";

import { useState } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/common/footer";
import { WhatsAppButton } from "@/components/common/whatsapp-button";

export default function RoomsPage() {
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);

  const rooms = [
    {
      id: 1,
      name: "Royal Suite",
      category: "Premium",
      price: "₹15,000",
      capacity: "4 guests",
      size: "1,200 sq ft",
      image: "🛏️",
      description: "Our most luxurious accommodation featuring royal decor, private balcony, and butler service.",
      amenities: [
        "King-size bed with premium linens",
        "Private balcony with city view",
        "Butler service 24/7",
        "Luxury bathroom with jacuzzi",
        "Living room with seating area",
        "Mini bar and coffee maker",
        "Free WiFi and smart TV",
        "Room service available"
      ],
      features: ["Balcony", "Jacuzzi", "Butler Service", "City View", "Living Room"]
    },
    {
      id: 2,
      name: "Deluxe Room",
      category: "Standard",
      price: "₹8,000",
      capacity: "2 guests",
      size: "400 sq ft",
      image: "🛏️",
      description: "Comfortable and modern room with all essential amenities for a pleasant stay.",
      amenities: [
        "Queen-size bed with comfortable linens",
        "Modern bathroom with shower",
        "Work desk and chair",
        "Mini refrigerator",
        "Free WiFi and TV",
        "Room service available",
        "Daily housekeeping",
        "Air conditioning"
      ],
      features: ["Modern Design", "Work Desk", "Free WiFi", "Room Service", "AC"]
    },
    {
      id: 3,
      name: "Family Room",
      category: "Family",
      price: "₹12,000",
      capacity: "6 guests",
      size: "800 sq ft",
      image: "🏠",
      description: "Spacious family accommodation with separate living area and kitchenette.",
      amenities: [
        "Two bedrooms with multiple beds",
        "Separate living room",
        "Kitchenette with basic appliances",
        "Two bathrooms",
        "Dining area",
        "Free WiFi and multiple TVs",
        "Laundry service",
        "Family-friendly amenities"
      ],
      features: ["Two Bedrooms", "Kitchenette", "Living Room", "Family-Friendly", "Laundry"]
    },
    {
      id: 4,
      name: "Executive Suite",
      category: "Business",
      price: "₹18,000",
      capacity: "3 guests",
      size: "900 sq ft",
      image: "💼",
      description: "Perfect for business travelers with dedicated workspace and meeting facilities.",
      amenities: [
        "King-size bed with premium linens",
        "Dedicated workspace with desk",
        "Meeting room access",
        "High-speed WiFi",
        "Business center access",
        "Complimentary breakfast",
        "Concierge service",
        "Express check-in/out"
      ],
      features: ["Business Center", "Meeting Room", "High-Speed WiFi", "Breakfast", "Concierge"]
    },
    {
      id: 5,
      name: "Garden View Room",
      category: "Premium",
      price: "₹10,000",
      capacity: "2 guests",
      size: "500 sq ft",
      image: "🌺",
      description: "Peaceful room with beautiful garden views and natural lighting.",
      amenities: [
        "Queen-size bed with garden view",
        "Private balcony overlooking garden",
        "Modern bathroom",
        "Comfortable seating area",
        "Free WiFi and smart TV",
        "Garden access",
        "Room service available",
        "Natural lighting"
      ],
      features: ["Garden View", "Balcony", "Garden Access", "Natural Light", "Peaceful"]
    },
    {
      id: 6,
      name: "Presidential Suite",
      category: "Luxury",
      price: "₹25,000",
      capacity: "6 guests",
      size: "2,000 sq ft",
      image: "👑",
      description: "Ultimate luxury experience with multiple rooms, private terrace, and exclusive services.",
      amenities: [
        "Master bedroom with king bed",
        "Two additional bedrooms",
        "Private terrace with city views",
        "Full kitchen with chef service",
        "Living room and dining room",
        "Private butler and concierge",
        "Luxury bathroom with spa features",
        "Exclusive access to premium facilities"
      ],
      features: ["Private Terrace", "Chef Service", "Multiple Rooms", "Exclusive Access", "Spa Bathroom"]
    }
  ];

  const closeModal = () => setSelectedRoom(null);

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <section style={{ 
          padding: '6rem 0', 
          background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&h=1080&fit=crop&crop=center")',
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
                Premium Rooms & Suites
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
                Experience luxury and comfort in our carefully designed accommodations, perfect for every occasion.
              </p>
            </div>
          </div>
        </section>

        {/* Rooms Grid */}
        <section style={{ padding: '4rem 0', background: 'transparent' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
            <h2 style={{ 
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', 
              fontWeight: 'bold', 
              color: '#1a202c', 
              textAlign: 'center', 
              marginBottom: '3rem', 
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              Choose Your Perfect Stay
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
              {rooms.map((room) => (
                <div 
                  key={room.id}
                  className="gallery-card"
                  style={{ 
                    padding: '2rem',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                  onClick={() => setSelectedRoom(room.id)}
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
                    {room.image}
                  </div>
                  
                  <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ 
                      fontSize: '1.5rem', 
                      fontWeight: 'bold', 
                      color: '#1a202c', 
                      marginBottom: '0.5rem',
                      textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                    }}>
                      {room.name}
                    </h3>
                    <span style={{ 
                      background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                      color: 'white', 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '9999px', 
                      fontSize: '0.8rem',
                      fontWeight: 'bold'
                    }}>
                      {room.category}
                    </span>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ textAlign: 'center' }}>
                      <p style={{ color: '#667eea', fontWeight: 'bold', fontSize: '1.2rem' }}>
                        {room.price}
                      </p>
                      <p style={{ color: '#4a5568', fontSize: '0.9rem' }}>per night</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <p style={{ color: '#667eea', fontWeight: 'bold', fontSize: '1.2rem' }}>
                        {room.capacity}
                      </p>
                      <p style={{ color: '#4a5568', fontSize: '0.9rem' }}>guests</p>
                    </div>
                  </div>
                  
                  <p style={{ 
                    color: '#4a5568', 
                    lineHeight: '1.6', 
                    marginBottom: '1rem',
                    textAlign: 'center'
                  }}>
                    {room.description}
                  </p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                    {room.features.slice(0, 3).map((feature, index) => (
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
                    textAlign: 'center', 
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
                Ready to Book Your Stay?
              </h2>
              <p style={{ 
                color: '#4a5568', 
                marginBottom: '2rem', 
                fontSize: '1.1rem',
                lineHeight: '1.6'
              }}>
                Contact us to check availability and make your reservation. We offer special rates for extended stays and group bookings.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                <a 
                  href="https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20a%20room"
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

      {/* Room Details Modal */}
      {selectedRoom && (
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
              maxHeight: '90vh',
              overflow: 'auto',
              position: 'relative'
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
              const room = rooms.find(r => r.id === selectedRoom);
              if (!room) return null;
              
              return (
                <>
                  <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ 
                      width: '8rem', 
                      height: '8rem', 
                      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(102, 126, 234, 0.05))', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      margin: '0 auto 1rem',
                      fontSize: '4rem'
                    }}>
                      {room.image}
                    </div>
                    
                    <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a202c', marginBottom: '0.5rem' }}>
                      {room.name}
                    </h2>
                    <span style={{ 
                      background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                      color: 'white', 
                      padding: '0.5rem 1rem', 
                      borderRadius: '9999px', 
                      fontSize: '0.9rem',
                      fontWeight: 'bold'
                    }}>
                      {room.category}
                    </span>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                    <div style={{ textAlign: 'center' }}>
                      <p style={{ color: '#667eea', fontWeight: 'bold', fontSize: '1.5rem' }}>
                        {room.price}
                      </p>
                      <p style={{ color: '#4a5568', fontSize: '0.9rem' }}>per night</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <p style={{ color: '#667eea', fontWeight: 'bold', fontSize: '1.5rem' }}>
                        {room.capacity}
                      </p>
                      <p style={{ color: '#4a5568', fontSize: '0.9rem' }}>guests</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <p style={{ color: '#667eea', fontWeight: 'bold', fontSize: '1.5rem' }}>
                        {room.size}
                      </p>
                      <p style={{ color: '#4a5568', fontSize: '0.9rem' }}>size</p>
                    </div>
                  </div>
                  
                  <p style={{ color: '#4a5568', lineHeight: '1.6', marginBottom: '2rem', fontSize: '1.1rem' }}>
                    {room.description}
                  </p>
                  
                  <div style={{ marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1a202c', marginBottom: '1rem' }}>
                      Amenities
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem' }}>
                      {room.amenities.map((amenity, index) => (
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
                          {amenity}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div style={{ textAlign: 'center' }}>
                    <a 
                      href={`https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20the%20${room.name}`}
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
                      💬 Book This Room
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
