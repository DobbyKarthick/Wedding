"use client";

import { useState } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/common/footer";
import { WhatsAppButton } from "@/components/common/whatsapp-button";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guests: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: '',
      eventDate: '',
      guests: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: "📞",
      title: "Phone",
      details: ["+91 98765 43210", "+91 98765 43211"],
      action: "tel:+919876543210"
    },
    {
      icon: "💬",
      title: "WhatsApp",
      details: ["+91 98765 43210", "Instant responses"],
      action: "https://wa.me/+919876543210"
    },
    {
      icon: "✉️",
      title: "Email",
      details: ["bookings@royalmahal.example", "info@royalmahal.example"],
      action: "mailto:bookings@royalmahal.example"
    },
    {
      icon: "📍",
      title: "Address",
      details: ["123 Royal Street", "Mahal District", "City - 600001"],
      action: "https://maps.google.com"
    }
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 8:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 6:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 4:00 PM" }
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
                Contact Us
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
                Get in touch with us to plan your perfect event. We're here to help make your dreams come true.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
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
              Get In Touch
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  className="service-card"
                  style={{ 
                    padding: '2rem',
                    textAlign: 'center',
                    cursor: 'pointer'
                  }}
                  onClick={() => window.open(info.action, '_blank')}
                >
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
                    {info.icon}
                  </div>
                  
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: 'bold', 
                    color: '#1a202c', 
                    marginBottom: '1rem',
                    textShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}>
                    {info.title}
                  </h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} style={{ 
                        color: '#4a5568', 
                        fontSize: '1rem',
                        margin: 0
                      }}>
                        {detail}
                      </p>
                    ))}
                  </div>
                  
                  <div style={{ 
                    marginTop: '1rem',
                    color: '#667eea',
                    fontWeight: 'bold',
                    fontSize: '0.9rem'
                  }}>
                    Click to {info.title === 'Address' ? 'view on map' : 'contact'}
                  </div>
                </div>
              ))}
            </div>

            {/* Business Hours */}
            <div className="service-card" style={{ 
              padding: '2rem',
              maxWidth: '600px',
              margin: '0 auto',
              textAlign: 'center'
            }}>
              <h3 style={{ 
                fontSize: '1.5rem', 
                fontWeight: 'bold', 
                color: '#1a202c', 
                marginBottom: '1.5rem',
                textShadow: '0 1px 2px rgba(0,0,0,0.05)'
              }}>
                Business Hours
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {businessHours.map((schedule, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    padding: '0.75rem',
                    background: 'rgba(102, 126, 234, 0.05)',
                    borderRadius: '0.5rem',
                    border: '1px solid rgba(102, 126, 234, 0.1)'
                  }}>
                    <span style={{ 
                      color: '#1a202c', 
                      fontWeight: '600',
                      fontSize: '1rem'
                    }}>
                      {schedule.day}
                    </span>
                    <span style={{ 
                      color: '#667eea', 
                      fontWeight: 'bold',
                      fontSize: '1rem'
                    }}>
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section style={{ padding: '4rem 0', background: 'transparent' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1rem' }}>
            <h2 style={{ 
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', 
              fontWeight: 'bold', 
              color: '#1a202c', 
              textAlign: 'center', 
              marginBottom: '3rem', 
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              Send Us a Message
            </h2>
            
            <div className="glass-card" style={{ padding: '3rem' }}>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ 
                      display: 'block', 
                      color: '#1a202c', 
                      fontWeight: '600', 
                      marginBottom: '0.5rem',
                      fontSize: '1rem'
                    }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid rgba(102, 126, 234, 0.3)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        background: 'rgba(255, 255, 255, 0.9)',
                        color: '#1a202c'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{ 
                      display: 'block', 
                      color: '#1a202c', 
                      fontWeight: '600', 
                      marginBottom: '0.5rem',
                      fontSize: '1rem'
                    }}>
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid rgba(102, 126, 234, 0.3)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        background: 'rgba(255, 255, 255, 0.9)',
                        color: '#1a202c'
                      }}
                    />
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ 
                      display: 'block', 
                      color: '#1a202c', 
                      fontWeight: '600', 
                      marginBottom: '0.5rem',
                      fontSize: '1rem'
                    }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid rgba(102, 126, 234, 0.3)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        background: 'rgba(255, 255, 255, 0.9)',
                        color: '#1a202c'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{ 
                      display: 'block', 
                      color: '#1a202c', 
                      fontWeight: '600', 
                      marginBottom: '0.5rem',
                      fontSize: '1rem'
                    }}>
                      Event Type
                    </label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid rgba(102, 126, 234, 0.3)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        background: 'rgba(255, 255, 255, 0.9)',
                        color: '#1a202c'
                      }}
                    >
                      <option value="">Select Event Type</option>
                      <option value="wedding">Wedding</option>
                      <option value="reception">Reception</option>
                      <option value="birthday">Birthday Party</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ 
                      display: 'block', 
                      color: '#1a202c', 
                      fontWeight: '600', 
                      marginBottom: '0.5rem',
                      fontSize: '1rem'
                    }}>
                      Event Date
                    </label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid rgba(102, 126, 234, 0.3)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        background: 'rgba(255, 255, 255, 0.9)',
                        color: '#1a202c'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{ 
                      display: 'block', 
                      color: '#1a202c', 
                      fontWeight: '600', 
                      marginBottom: '0.5rem',
                      fontSize: '1rem'
                    }}>
                      Number of Guests
                    </label>
                    <input
                      type="number"
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      placeholder="Approximate number"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid rgba(102, 126, 234, 0.3)',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        background: 'rgba(255, 255, 255, 0.9)',
                        color: '#1a202c'
                      }}
                    />
                  </div>
                </div>
                
                <div>
                  <label style={{ 
                    display: 'block', 
                    color: '#1a202c', 
                    fontWeight: '600', 
                    marginBottom: '0.5rem',
                    fontSize: '1rem'
                  }}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    placeholder="Tell us about your event requirements..."
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid rgba(102, 126, 234, 0.3)',
                      borderRadius: '0.5rem',
                      fontSize: '1rem',
                      background: 'rgba(255, 255, 255, 0.9)',
                      color: '#1a202c',
                      resize: 'vertical'
                    }}
                  />
                </div>
                
                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                  <button
                    type="submit"
                    style={{
                      background: 'linear-gradient(135deg, #4edcc4, #25d366)',
                      color: 'white',
                      padding: '1rem 3rem',
                      borderRadius: '9999px',
                      fontWeight: 'bold',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                      transition: 'all 0.3s ease',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '1.1rem'
                    }}
                  >
                    📧 Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
