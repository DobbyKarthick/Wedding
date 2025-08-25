"use client";

import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/common/footer";
import { WhatsAppButton } from "@/components/common/whatsapp-button";

export default function PackagesPage() {
  const packages = [
    {
      name: "Basic Package",
      price: "₹50,000",
      duration: "1 Day",
      guests: "100 guests",
      category: "Economy",
      description: "Perfect for intimate gatherings and small celebrations.",
      features: [
        "Venue rental (8 hours)",
        "Basic decoration",
        "Standard catering (lunch/dinner)",
        "Basic sound system",
        "Parking space",
        "Basic lighting",
        "Tables and chairs",
        "Cleaning service"
      ],
      exclusions: [
        "Premium decoration",
        "Photography services",
        "DJ or live music",
        "Premium catering options",
        "Additional hours"
      ],
      popular: false
    },
    {
      name: "Standard Package",
      price: "₹1,00,000",
      duration: "1 Day",
      guests: "200 guests",
      category: "Popular",
      description: "Our most popular package offering great value with comprehensive services.",
      features: [
        "Venue rental (12 hours)",
        "Premium decoration",
        "Multi-course catering",
        "Professional sound system",
        "Ample parking space",
        "Professional lighting",
        "Premium tables and chairs",
        "Event coordinator",
        "Basic photography (2 hours)",
        "Cleaning and setup"
      ],
      exclusions: [
        "Premium photography packages",
        "Live entertainment",
        "Premium alcohol service",
        "Extended hours"
      ],
      popular: true
    },
    {
      name: "Premium Package",
      price: "₹2,00,000",
      duration: "2 Days",
      guests: "300 guests",
      category: "Luxury",
      description: "Luxury experience with premium services and extended duration.",
      features: [
        "Venue rental (2 days)",
        "Luxury decoration",
        "Multi-cuisine catering",
        "Professional audio-visual system",
        "Valet parking service",
        "Professional lighting and effects",
        "Premium furniture",
        "Dedicated event manager",
        "Professional photography (full day)",
        "DJ or live music",
        "Welcome drinks",
        "Setup and cleanup"
      ],
      exclusions: [
        "Premium alcohol packages",
        "Additional decoration themes",
        "Extended photography coverage"
      ],
      popular: false
    },
    {
      name: "Royal Package",
      price: "₹5,00,000",
      duration: "3 Days",
      guests: "500+ guests",
      category: "Ultimate",
      description: "Ultimate luxury experience with everything included for grand celebrations.",
      features: [
        "Venue rental (3 days)",
        "Royal decoration with themes",
        "Gourmet multi-cuisine catering",
        "Professional audio-visual system",
        "Valet parking and security",
        "Professional lighting and special effects",
        "Luxury furniture and seating",
        "Personal event director",
        "Professional photography and videography",
        "Live entertainment (DJ + Live music)",
        "Premium alcohol service",
        "Welcome reception",
        "Guest accommodation (limited rooms)",
        "Transportation service",
        "Complete setup and cleanup"
      ],
      exclusions: [
        "Additional accommodation",
        "Custom decoration themes",
        "Extended entertainment"
      ],
      popular: false
    }
  ];

  const addOns = [
    {
      name: "Professional Photography",
      price: "₹15,000",
      description: "Full day coverage with edited photos and album",
      category: "Media"
    },
    {
      name: "Videography Service",
      price: "₹25,000",
      description: "Professional video coverage with highlights reel",
      category: "Media"
    },
    {
      name: "Live Music Band",
      price: "₹20,000",
      description: "Professional live music performance",
      category: "Entertainment"
    },
    {
      name: "DJ Service",
      price: "₹10,000",
      description: "Professional DJ with music selection",
      category: "Entertainment"
    },
    {
      name: "Premium Decoration",
      price: "₹30,000",
      description: "Custom theme decoration with premium materials",
      category: "Decoration"
    },
    {
      name: "Premium Catering",
      price: "₹50,000",
      description: "Gourmet multi-cuisine with premium ingredients",
      category: "Catering"
    },
    {
      name: "Alcohol Service",
      price: "₹40,000",
      description: "Premium alcohol service with bartenders",
      category: "Catering"
    },
    {
      name: "Guest Accommodation",
      price: "₹5,000/room",
      description: "Additional guest rooms for overnight stay",
      category: "Accommodation"
    }
  ];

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
                Wedding Packages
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
                Choose from our carefully crafted packages designed to make your special day perfect.
              </p>
            </div>
          </div>
        </section>

        {/* Packages Grid */}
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
              Choose Your Perfect Package
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {packages.map((pkg, index) => (
                <div 
                  key={index}
                  className="service-card"
                  style={{ 
                    padding: '2rem',
                    position: 'relative',
                    border: pkg.popular ? '2px solid #667eea' : '1px solid rgba(102, 126, 234, 0.2)',
                    transform: pkg.popular ? 'scale(1.02)' : 'scale(1)'
                  }}
                >
                  {pkg.popular && (
                    <div style={{
                      position: 'absolute',
                      top: '-1rem',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: 'linear-gradient(135deg, #667eea, #764ba2)',
                      color: 'white',
                      padding: '0.5rem 1.5rem',
                      borderRadius: '9999px',
                      fontSize: '0.9rem',
                      fontWeight: 'bold'
                    }}>
                      Most Popular
                    </div>
                  )}
                  
                  <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h3 style={{ 
                      fontSize: '1.75rem', 
                      fontWeight: 'bold', 
                      color: '#1a202c', 
                      marginBottom: '0.5rem',
                      textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                    }}>
                      {pkg.name}
                    </h3>
                    <span style={{ 
                      background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                      color: 'white', 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '9999px', 
                      fontSize: '0.8rem',
                      fontWeight: 'bold'
                    }}>
                      {pkg.category}
                    </span>
                  </div>
                  
                  <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#667eea', marginBottom: '0.5rem' }}>
                      {pkg.price}
                    </div>
                    <div style={{ color: '#4a5568', fontSize: '1rem', marginBottom: '1rem' }}>
                      {pkg.duration} • {pkg.guests}
                    </div>
                    <p style={{ color: '#4a5568', lineHeight: '1.6' }}>
                      {pkg.description}
                    </p>
                  </div>
                  
                  <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ 
                      fontSize: '1.1rem', 
                      fontWeight: 'bold', 
                      color: '#1a202c', 
                      marginBottom: '1rem',
                      textAlign: 'center'
                    }}>
                      What's Included
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {pkg.features.map((feature, featureIndex) => (
                        <li key={featureIndex} style={{ 
                          color: '#4a5568', 
                          fontSize: '0.9rem', 
                          marginBottom: '0.5rem',
                          paddingLeft: '1rem',
                          position: 'relative'
                        }}>
                          <span style={{ 
                            position: 'absolute', 
                            left: 0, 
                            color: '#22c55e' 
                          }}>✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ 
                      fontSize: '1.1rem', 
                      fontWeight: 'bold', 
                      color: '#1a202c', 
                      marginBottom: '1rem',
                      textAlign: 'center'
                    }}>
                      Not Included
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {pkg.exclusions.map((exclusion, exclusionIndex) => (
                        <li key={exclusionIndex} style={{ 
                          color: '#ef4444', 
                          fontSize: '0.9rem', 
                          marginBottom: '0.5rem',
                          paddingLeft: '1rem',
                          position: 'relative'
                        }}>
                          <span style={{ 
                            position: 'absolute', 
                            left: 0, 
                            color: '#ef4444' 
                          }}>✗</span>
                          {exclusion}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div style={{ textAlign: 'center' }}>
                    <a 
                      href={`https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20the%20${pkg.name}%20package`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ 
                        background: pkg.popular 
                          ? 'linear-gradient(135deg, #4edcc4, #25d366)' 
                          : 'rgba(102, 126, 234, 0.1)',
                        color: pkg.popular ? 'white' : '#667eea', 
                        padding: '1rem 2rem', 
                        borderRadius: '9999px', 
                        fontWeight: 'bold', 
                        boxShadow: '0 10px 30px rgba(0,0,0,0.2)', 
                        transition: 'all 0.3s ease', 
                        border: pkg.popular ? 'none' : '1px solid rgba(102, 126, 234, 0.3)', 
                        cursor: 'pointer',
                        textDecoration: 'none',
                        display: 'inline-block',
                        width: '100%'
                      }}
                    >
                      💬 Book This Package
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Add-ons Section */}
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
              Additional Services
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              {addOns.map((addon, index) => (
                <div 
                  key={index}
                  className="gallery-card"
                  style={{ 
                    padding: '1.5rem',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ 
                    width: '4rem', 
                    height: '4rem', 
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(102, 126, 234, 0.05))', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    margin: '0 auto 1rem',
                    fontSize: '2rem'
                  }}>
                    {addon.category === 'Media' ? '📷' : 
                     addon.category === 'Entertainment' ? '🎵' : 
                     addon.category === 'Decoration' ? '🌸' : 
                     addon.category === 'Catering' ? '🍽️' : '🛏️'}
                  </div>
                  
                  <h3 style={{ 
                    fontSize: '1.25rem', 
                    fontWeight: 'bold', 
                    color: '#1a202c', 
                    marginBottom: '0.5rem',
                    textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}>
                    {addon.name}
                  </h3>
                  
                  <div style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: 'bold', 
                    color: '#667eea', 
                    marginBottom: '0.5rem'
                  }}>
                    {addon.price}
                  </div>
                  
                  <p style={{ 
                    color: '#4a5568', 
                    fontSize: '0.9rem',
                    lineHeight: '1.5'
                  }}>
                    {addon.description}
                  </p>
                  
                  <span style={{ 
                    background: 'rgba(102, 126, 234, 0.1)', 
                    color: '#667eea', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '0.25rem', 
                    fontSize: '0.8rem',
                    fontWeight: '500',
                    marginTop: '1rem',
                    display: 'inline-block'
                  }}>
                    {addon.category}
                  </span>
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
                Need a Custom Package?
              </h2>
              <p style={{ 
                color: '#4a5568', 
                marginBottom: '2rem', 
                fontSize: '1.1rem',
                lineHeight: '1.6'
              }}>
                We can create a custom package tailored to your specific needs and budget. Contact us to discuss your requirements.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                <a 
                  href="https://wa.me/+919876543210?text=Hi%2C%20I%20would%20like%20to%20discuss%20a%20custom%20package"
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
                  💬 Discuss Custom Package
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

      <Footer />
      <WhatsAppButton />
    </>
  );
}
