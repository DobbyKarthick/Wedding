"use client";

import { useState } from "react";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/common/footer";
import { WhatsAppButton } from "@/components/common/whatsapp-button";

export default function BookPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Basic Information
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guests: '',
    
    // Step 2: Venue & Package
    venueType: '',
    packageType: '',
    additionalServices: [],
    
    // Step 3: Details
    startTime: '',
    endTime: '',
    specialRequirements: '',
    budget: '',
    
    // Step 4: Contact Preferences
    preferredContact: 'whatsapp',
    bestTimeToContact: '',
    additionalNotes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (service: string) => {
    setFormData(prev => ({
      ...prev,
      additionalServices: prev.additionalServices.includes(service)
        ? prev.additionalServices.filter(s => s !== service)
        : [...prev.additionalServices, service]
    }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    alert('Thank you for your booking request! We will contact you within 24 hours to confirm your reservation.');
    // Reset form
    setFormData({
      name: '', email: '', phone: '', eventType: '', eventDate: '', guests: '',
      venueType: '', packageType: '', additionalServices: [],
      startTime: '', endTime: '', specialRequirements: '', budget: '',
      preferredContact: 'whatsapp', bestTimeToContact: '', additionalNotes: ''
    });
    setCurrentStep(1);
  };

  const steps = [
    { number: 1, title: "Basic Information" },
    { number: 2, title: "Venue & Package" },
    { number: 3, title: "Event Details" },
    { number: 4, title: "Contact Preferences" }
  ];

  const eventTypes = ["Wedding", "Reception", "Birthday Party", "Corporate Event", "Other"];
  const venueTypes = ["Grand Wedding Hall", "Reception Hall", "Outdoor Garden", "Conference Room", "Multiple Venues"];
  const packageTypes = ["Basic Package", "Standard Package", "Premium Package", "Royal Package", "Custom Package"];
  const additionalServices = [
    "Professional Photography", "Videography", "Live Music Band", "DJ Service", 
    "Premium Decoration", "Premium Catering", "Alcohol Service", "Guest Accommodation"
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
                Book Your Event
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
                Reserve your perfect venue and let us help you create an unforgettable celebration.
              </p>
            </div>
          </div>
        </section>

        {/* Progress Steps */}
        <section style={{ padding: '2rem 0', background: 'transparent' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem' }}>
              {steps.map((step) => (
                <div key={step.number} style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{
                    width: '3rem',
                    height: '3rem',
                    borderRadius: '50%',
                    background: currentStep >= step.number 
                      ? 'linear-gradient(135deg, #667eea, #764ba2)' 
                      : 'rgba(102, 126, 234, 0.1)',
                    color: currentStep >= step.number ? 'white' : '#667eea',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    margin: '0 auto 0.5rem',
                    fontSize: '1.2rem'
                  }}>
                    {step.number}
                  </div>
                  <p style={{
                    color: currentStep >= step.number ? '#1a202c' : '#4a5568',
                    fontWeight: currentStep >= step.number ? 'bold' : 'normal',
                    fontSize: '0.9rem'
                  }}>
                    {step.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section style={{ padding: '2rem 0 4rem', background: 'transparent' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1rem' }}>
            <div className="glass-card" style={{ padding: '3rem' }}>
              <form onSubmit={handleSubmit}>
                {/* Step 1: Basic Information */}
                {currentStep === 1 && (
                  <div>
                    <h2 style={{ 
                      fontSize: '2rem', 
                      fontWeight: 'bold', 
                      color: '#1a202c', 
                      marginBottom: '2rem',
                      textAlign: 'center'
                    }}>
                      Basic Information
                    </h2>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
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
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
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
                          Event Type *
                        </label>
                        <select
                          name="eventType"
                          value={formData.eventType}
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
                        >
                          <option value="">Select Event Type</option>
                          {eventTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                      <div>
                        <label style={{ 
                          display: 'block', 
                          color: '#1a202c', 
                          fontWeight: '600', 
                          marginBottom: '0.5rem',
                          fontSize: '1rem'
                        }}>
                          Event Date *
                        </label>
                        <input
                          type="date"
                          name="eventDate"
                          value={formData.eventDate}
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
                          Number of Guests *
                        </label>
                        <input
                          type="number"
                          name="guests"
                          value={formData.guests}
                          onChange={handleInputChange}
                          required
                          min="1"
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
                  </div>
                )}

                {/* Step 2: Venue & Package */}
                {currentStep === 2 && (
                  <div>
                    <h2 style={{ 
                      fontSize: '2rem', 
                      fontWeight: 'bold', 
                      color: '#1a202c', 
                      marginBottom: '2rem',
                      textAlign: 'center'
                    }}>
                      Venue & Package Selection
                    </h2>
                    
                    <div style={{ marginBottom: '2rem' }}>
                      <label style={{ 
                        display: 'block', 
                        color: '#1a202c', 
                        fontWeight: '600', 
                        marginBottom: '0.5rem',
                        fontSize: '1rem'
                      }}>
                        Preferred Venue Type *
                      </label>
                      <select
                        name="venueType"
                        value={formData.venueType}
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
                      >
                        <option value="">Select Venue Type</option>
                        {venueTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div style={{ marginBottom: '2rem' }}>
                      <label style={{ 
                        display: 'block', 
                        color: '#1a202c', 
                        fontWeight: '600', 
                        marginBottom: '0.5rem',
                        fontSize: '1rem'
                      }}>
                        Package Type *
                      </label>
                      <select
                        name="packageType"
                        value={formData.packageType}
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
                      >
                        <option value="">Select Package Type</option>
                        {packageTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label style={{ 
                        display: 'block', 
                        color: '#1a202c', 
                        fontWeight: '600', 
                        marginBottom: '1rem',
                        fontSize: '1rem'
                      }}>
                        Additional Services (Optional)
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        {additionalServices.map((service) => (
                          <label key={service} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '0.5rem',
                            cursor: 'pointer',
                            padding: '0.5rem',
                            borderRadius: '0.25rem',
                            background: 'rgba(102, 126, 234, 0.05)'
                          }}>
                            <input
                              type="checkbox"
                              checked={formData.additionalServices.includes(service)}
                              onChange={() => handleCheckboxChange(service)}
                              style={{ width: '1rem', height: '1rem' }}
                            />
                            <span style={{ color: '#4a5568', fontSize: '0.9rem' }}>{service}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Event Details */}
                {currentStep === 3 && (
                  <div>
                    <h2 style={{ 
                      fontSize: '2rem', 
                      fontWeight: 'bold', 
                      color: '#1a202c', 
                      marginBottom: '2rem',
                      textAlign: 'center'
                    }}>
                      Event Details
                    </h2>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                      <div>
                        <label style={{ 
                          display: 'block', 
                          color: '#1a202c', 
                          fontWeight: '600', 
                          marginBottom: '0.5rem',
                          fontSize: '1rem'
                        }}>
                          Start Time *
                        </label>
                        <input
                          type="time"
                          name="startTime"
                          value={formData.startTime}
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
                          End Time *
                        </label>
                        <input
                          type="time"
                          name="endTime"
                          value={formData.endTime}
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
                    
                    <div style={{ marginBottom: '2rem' }}>
                      <label style={{ 
                        display: 'block', 
                        color: '#1a202c', 
                        fontWeight: '600', 
                        marginBottom: '0.5rem',
                        fontSize: '1rem'
                      }}>
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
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
                        <option value="">Select Budget Range</option>
                        <option value="Under ₹50,000">Under ₹50,000</option>
                        <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                        <option value="₹1,00,000 - ₹2,00,000">₹1,00,000 - ₹2,00,000</option>
                        <option value="₹2,00,000 - ₹5,00,000">₹2,00,000 - ₹5,00,000</option>
                        <option value="Above ₹5,00,000">Above ₹5,00,000</option>
                      </select>
                    </div>
                    
                    <div>
                      <label style={{ 
                        display: 'block', 
                        color: '#1a202c', 
                        fontWeight: '600', 
                        marginBottom: '0.5rem',
                        fontSize: '1rem'
                      }}>
                        Special Requirements
                      </label>
                      <textarea
                        name="specialRequirements"
                        value={formData.specialRequirements}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Any special requirements, themes, or specific requests..."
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
                  </div>
                )}

                {/* Step 4: Contact Preferences */}
                {currentStep === 4 && (
                  <div>
                    <h2 style={{ 
                      fontSize: '2rem', 
                      fontWeight: 'bold', 
                      color: '#1a202c', 
                      marginBottom: '2rem',
                      textAlign: 'center'
                    }}>
                      Contact Preferences
                    </h2>
                    
                    <div style={{ marginBottom: '2rem' }}>
                      <label style={{ 
                        display: 'block', 
                        color: '#1a202c', 
                        fontWeight: '600', 
                        marginBottom: '0.5rem',
                        fontSize: '1rem'
                      }}>
                        Preferred Contact Method *
                      </label>
                      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {['whatsapp', 'phone', 'email'].map((method) => (
                          <label key={method} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '0.5rem',
                            cursor: 'pointer',
                            padding: '0.75rem 1rem',
                            borderRadius: '0.5rem',
                            background: formData.preferredContact === method 
                              ? 'rgba(102, 126, 234, 0.1)' 
                              : 'rgba(102, 126, 234, 0.05)',
                            border: formData.preferredContact === method 
                              ? '1px solid rgba(102, 126, 234, 0.3)' 
                              : '1px solid transparent'
                          }}>
                            <input
                              type="radio"
                              name="preferredContact"
                              value={method}
                              checked={formData.preferredContact === method}
                              onChange={handleInputChange}
                              style={{ width: '1rem', height: '1rem' }}
                            />
                            <span style={{ 
                              color: '#4a5568', 
                              fontSize: '1rem',
                              textTransform: 'capitalize'
                            }}>
                              {method === 'whatsapp' ? 'WhatsApp' : method}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                    
                    <div style={{ marginBottom: '2rem' }}>
                      <label style={{ 
                        display: 'block', 
                        color: '#1a202c', 
                        fontWeight: '600', 
                        marginBottom: '0.5rem',
                        fontSize: '1rem'
                      }}>
                        Best Time to Contact
                      </label>
                      <select
                        name="bestTimeToContact"
                        value={formData.bestTimeToContact}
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
                        <option value="">Select Best Time</option>
                        <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                        <option value="Afternoon (12 PM - 3 PM)">Afternoon (12 PM - 3 PM)</option>
                        <option value="Evening (3 PM - 6 PM)">Evening (3 PM - 6 PM)</option>
                        <option value="Night (6 PM - 9 PM)">Night (6 PM - 9 PM)</option>
                        <option value="Any time">Any time</option>
                      </select>
                    </div>
                    
                    <div>
                      <label style={{ 
                        display: 'block', 
                        color: '#1a202c', 
                        fontWeight: '600', 
                        marginBottom: '0.5rem',
                        fontSize: '1rem'
                      }}>
                        Additional Notes
                      </label>
                      <textarea
                        name="additionalNotes"
                        value={formData.additionalNotes}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Any additional information or questions..."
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
                  </div>
                )}

                {/* Navigation Buttons */}
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginTop: '3rem',
                  gap: '1rem'
                }}>
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      style={{
                        background: 'rgba(102, 126, 234, 0.1)',
                        color: '#667eea',
                        padding: '1rem 2rem',
                        borderRadius: '9999px',
                        fontWeight: 'bold',
                        border: '1px solid rgba(102, 126, 234, 0.3)',
                        cursor: 'pointer',
                        fontSize: '1rem'
                      }}
                    >
                      ← Previous
                    </button>
                  )}
                  
                  {currentStep < 4 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      style={{
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        color: 'white',
                        padding: '1rem 2rem',
                        borderRadius: '9999px',
                        fontWeight: 'bold',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        marginLeft: 'auto'
                      }}
                    >
                      Next →
                    </button>
                  ) : (
                    <button
                      type="submit"
                      style={{
                        background: 'linear-gradient(135deg, #4edcc4, #25d366)',
                        color: 'white',
                        padding: '1rem 2rem',
                        borderRadius: '9999px',
                        fontWeight: 'bold',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        marginLeft: 'auto'
                      }}
                    >
                      📧 Submit Booking Request
                    </button>
                  )}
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
