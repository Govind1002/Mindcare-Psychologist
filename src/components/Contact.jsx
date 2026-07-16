import { useState, useRef, useEffect } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const fadeRefs = useRef([]);
  const addRef = el => { if (el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el); };

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    fadeRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <section className={styles.contact} id="contact">
      <div className="section-inner">
        <div className={styles.contactGrid}>
          {/* Info */}
          <div className={styles.contactInfo}>
            <div className={`${styles.label} fade-up`} ref={addRef}><i className="fas fa-map-marker-alt"></i> Get In Touch</div>
            <h2 className={`${styles.title} fade-up`} ref={addRef}>Take the <span>First Step</span><br />Toward Healing</h2>
            <p className={`${styles.desc} fade-up`} ref={addRef}>Book a free 15-minute discovery call or schedule your first appointment. We are here to listen, without judgment, and guide you toward a healthier mind and life.</p>

            <div className={`${styles.contactDetails} fade-up`} ref={addRef}>
              {[
                { icon: 'fas fa-phone-alt', label: 'Phone / WhatsApp', value: '+91 98915 05501' },
                { icon: 'fas fa-envelope', label: 'Email', value: 'info@mindcareservice.com' },
                { icon: 'fas fa-map-marker-alt', label: 'Clinic Address', value: 'Sector-12, Dwarka, New Delhi — 110075' },
                { icon: 'fas fa-clock', label: 'Clinic Hours', value: 'Monday–Saturday: 10:00 AM – 7:00 PM' },
              ].map((item, i) => (
                <div key={i} className={styles.contactItem}>
                  <div className={styles.contactIcon}><i className={item.icon}></i></div>
                  <div>
                    <div className={styles.contactLabel}>{item.label}</div>
                    <div className={styles.contactValue}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className={`${styles.formCard} fade-up`} ref={addRef}>
            <h3 className={styles.formTitle}>Book an Appointment</h3>
            <p className={styles.formSub}>Fill in the details below and we will contact you within 24 hours.</p>

            {!submitted ? (
              <form onSubmit={handleSubmit} id="appointment-form">
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel} htmlFor="fname">Full Name *</label>
                    <input id="fname" className={styles.formInput} type="text" placeholder="Your full name" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel} htmlFor="phone">Phone Number *</label>
                    <input id="phone" className={styles.formInput} type="tel" placeholder="+91 XXXXX XXXXX" required />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="email">Email Address</label>
                  <input id="email" className={styles.formInput} type="email" placeholder="your@email.com" />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="service">Service Needed *</label>
                  <select id="service" className={styles.formInput} required>
                    <option value="">— Select a Service —</option>
                    <option>Marriage / Couples Therapy</option>
                    <option>Child & Adolescent Psychology</option>
                    <option>De-Addiction & Recovery</option>
                    <option>Trauma & PTSD Therapy</option>
                    <option>Depression & Anxiety</option>
                    <option>Family Therapy</option>
                    <option>General Psychological Assessment</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="mode">Session Mode</label>
                  <select id="mode" className={styles.formInput}>
                    <option>In-Person (Dwarka, Delhi)</option>
                    <option>Online (Video Call)</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="message">Brief Description (Optional)</label>
                  <textarea id="message" className={styles.formInput} rows="3" placeholder="Describe what you're looking for..."></textarea>
                </div>
                <button type="submit" className={styles.formSubmit} id="submit-btn">
                  <i className="fas fa-paper-plane"></i> Send Appointment Request
                </button>
              </form>
            ) : (
              <div className={styles.successMsg}>
                <div className={styles.successIcon}>✅</div>
                <h4>Request Sent Successfully!</h4>
                <p>Thank you! Our team will contact you within 24 hours to confirm your appointment.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
