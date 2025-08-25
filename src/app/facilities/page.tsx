"use client";

import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/common/footer";
import { WhatsAppButton } from "@/components/common/whatsapp-button";

export default function FacilitiesPage() {
  const facilities = [
    {
      category: "Venue Spaces",
      items: [
        { name: "Grand Wedding Hall", capacity: "500+ guests", features: ["High ceilings", "Royal decorations", "Professional lighting"] },
        { name: "Reception Hall", capacity: "300 guests", features: ["Modern design", "Flexible seating", "Dance floor"] },
        { name: "Outdoor Garden", capacity: "200 guests", features: ["Natural beauty", "Garden seating", "Perfect for ceremonies"] },
        { name: "Conference Room", capacity: "100 guests", features: ["Business meetings", "Presentations", "Corporate events"] }
      ]
    },
    {
      category: "Accommodation",
      items: [
        { name: "Royal Suite", capacity: "4 guests", features: ["Luxury amenities", "Balcony view", "Butler service"] },
        { name: "Deluxe Room", capacity: "2 guests", features: ["Comfortable bed", "Modern bathroom", "Room service"] },
        { name: "Family Room", capacity: "6 guests", features: ["Spacious layout", "Kitchenette", "Living area"] }
      ]
    },
    {
      category: "Dining & Catering",
      items: [
        { name: "Main Kitchen", capacity: "500+ meals", features: ["Professional chefs", "Multiple cuisines", "Hygienic standards"] },
        { name: "Banquet Hall", capacity: "400 guests", features: ["Buffet setup", "A la carte", "Special dietary needs"] },
        { name: "Coffee Shop", capacity: "50 guests", features: ["Beverages", "Snacks", "Casual dining"] }
      ]
    },
    {
      category: "Amenities & Services",
      items: [
        { name: "Parking", capacity: "200+ vehicles", features: ["Secure parking", "Valet service", "24/7 security"] },
        { name: "WiFi", capacity: "Unlimited", features: ["High-speed internet", "Multiple access points", "Free for guests"] },
        { name: "Power Backup", capacity: "100% coverage", features: ["UPS systems", "Generator backup", "Uninterrupted service"] }
      ]
    }
  ];

  const specifications = [
    { category: "Venue", details: ["Total area: 50,000 sq ft", "Parking: 200+ vehicles", "Power: 100% backup", "Security: 24/7"] },
    { category: "Kitchen", details: ["Commercial kitchen", "Multiple cooking stations", "Hygiene certified", "Professional staff"] },
    { category: "Technology", details: ["High-speed WiFi", "Audio-visual systems", "Professional lighting", "Sound systems"] },
    { category: "Safety", details: ["Fire safety systems", "Emergency exits", "First aid facilities", "Security personnel"] }
  ];

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <section style={{ 
          padding: '6rem 0', 
          background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&h=1080&fit=crop&crop=center")',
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
                Our Facilities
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
                Discover our world-class amenities and state-of-the-art facilities designed to make your events truly memorable.
              </p>
            </div>
          </div>
        </section>

        {/* Facilities Overview */}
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
              Comprehensive Amenities
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {facilities.map((category, index) => (
                <div key={index} className="service-card" style={{ padding: '2rem' }}>
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: 'bold', 
                    color: '#1a202c', 
                    marginBottom: '1.5rem',
                    textAlign: 'center',
                    textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}>
                    {category.category}
                  </h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} style={{ 
                        padding: '1rem', 
                        background: 'rgba(102, 126, 234, 0.05)', 
                        borderRadius: '0.5rem',
                        border: '1px solid rgba(102, 126, 234, 0.1)'
                      }}>
                        <h4 style={{ 
                          fontSize: '1.1rem', 
                          fontWeight: 'bold', 
                          color: '#1a202c', 
                          marginBottom: '0.5rem',
                          textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                        }}>
                          {item.name}
                        </h4>
                        <p style={{ 
                          color: '#667eea', 
                          fontWeight: '600', 
                          marginBottom: '0.5rem',
                          fontSize: '0.9rem'
                        }}>
                          Capacity: {item.capacity}
                        </p>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                          {item.features.map((feature, featureIndex) => (
                            <li key={featureIndex} style={{ 
                              color: '#4a5568', 
                              fontSize: '0.9rem', 
                              marginBottom: '0.25rem',
                              paddingLeft: '1rem',
                              position: 'relative'
                            }}>
                              <span style={{ 
                                position: 'absolute', 
                                left: 0, 
                                color: '#667eea' 
                              }}>•</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specifications Table */}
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
              Technical Specifications
            </h2>
            
            <div className="glass-card" style={{ padding: '2rem', overflow: 'auto' }}>
              <table style={{ 
                width: '100%', 
                borderCollapse: 'collapse',
                color: '#1a202c'
              }}>
                <thead>
                  <tr style={{ 
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(102, 126, 234, 0.05))',
                    borderBottom: '2px solid rgba(102, 126, 234, 0.2)'
                  }}>
                    <th style={{ 
                      padding: '1rem', 
                      textAlign: 'left', 
                      fontWeight: 'bold',
                      fontSize: '1.1rem'
                    }}>
                      Category
                    </th>
                    <th style={{ 
                      padding: '1rem', 
                      textAlign: 'left', 
                      fontWeight: 'bold',
                      fontSize: '1.1rem'
                    }}>
                      Specifications
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {specifications.map((spec, index) => (
                    <tr key={index} style={{ 
                      borderBottom: '1px solid rgba(102, 126, 234, 0.1)'
                    }}>
                      <td style={{ 
                        padding: '1rem', 
                        fontWeight: 'bold',
                        color: '#667eea',
                        fontSize: '1rem'
                      }}>
                        {spec.category}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                          {spec.details.map((detail, detailIndex) => (
                            <li key={detailIndex} style={{ 
                              color: '#4a5568', 
                              marginBottom: '0.5rem',
                              paddingLeft: '1rem',
                              position: 'relative'
                            }}>
                              <span style={{ 
                                position: 'absolute', 
                                left: 0, 
                                color: '#667eea' 
                              }}>•</span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Download Section */}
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
                Download Complete Facilities Guide
              </h2>
              <p style={{ 
                color: '#4a5568', 
                marginBottom: '2rem', 
                fontSize: '1.1rem',
                lineHeight: '1.6'
              }}>
                Get detailed information about all our facilities, specifications, and booking procedures in our comprehensive PDF guide.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                <a 
                  href="/facilities-guide.pdf"
                  download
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
                  📄 Download PDF Guide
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
                  📞 Contact for Details
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
