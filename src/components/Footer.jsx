import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerGrid}>
          {/* Brand */}
          <div className={styles.footerBrand}>
            <a href="#" className={styles.logo}>
              <div className={styles.logoIcon}><i className="fas fa-brain"></i></div>
              <div>
                <div className={styles.logoName}>MindCare</div>
                <div className={styles.logoTagline}>Psychological Services</div>
              </div>
            </a>
            <p>RCI-registered psychological services in Dwarka, Delhi NCR. Evidence-based therapy for individuals, couples & families. 25+ years of healing, hope and transformation.</p>
            <div className={styles.social}>
              <a href="#" id="footer-facebook" aria-label="Facebook" className={styles.socialBtn}><i className="fab fa-facebook-f"></i></a>
              <a href="#" id="footer-instagram" aria-label="Instagram" className={styles.socialBtn}><i className="fab fa-instagram"></i></a>
              <a href="#" id="footer-youtube" aria-label="YouTube" className={styles.socialBtn}><i className="fab fa-youtube"></i></a>
              <a href="https://wa.me/919891505501" id="footer-whatsapp" aria-label="WhatsApp" className={styles.socialBtn}><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className={styles.colTitle}>Our Services</h4>
            <ul className={styles.links}>
              {['Marriage Counseling', 'Child Psychology', 'De-Addiction Therapy', 'Trauma & PTSD', 'Depression & Anxiety', 'Family Therapy'].map(s => (
                <li key={s}><a href="#services"><i className="fas fa-chevron-right"></i> {s}</a></li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.links}>
              <li><a href="#about"><i className="fas fa-chevron-right"></i> About Dr. Sharma</a></li>
              <li><a href="#testimonials"><i className="fas fa-chevron-right"></i> Client Reviews</a></li>
              <li><a href="#faq"><i className="fas fa-chevron-right"></i> FAQs</a></li>
              <li><a href="#contact"><i className="fas fa-chevron-right"></i> Book Appointment</a></li>
              <li><a href="#"><i className="fas fa-chevron-right"></i> Mental Health Blog</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={styles.colTitle}>Contact Us</h4>
            <ul className={styles.links}>
              <li><a href="tel:9891505501"><i className="fas fa-phone"></i> +91 98915 05501</a></li>
              <li><a href="mailto:info@mindcareservice.com"><i className="fas fa-envelope"></i> info@mindcareservice.com</a></li>
              <li><a href="#"><i className="fas fa-map-marker-alt"></i> Sector-12, Dwarka, Delhi</a></li>
              <li><a href="#"><i className="fas fa-clock"></i> Mon–Sat: 10 AM – 7 PM</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© 2025 MindCare Psychological Services. All rights reserved.</p>
          <p>Made with <span style={{ color: '#e25555' }}>♥</span> for mental wellness | <a href="#">Privacy Policy</a> | <a href="#">Terms</a></p>
        </div>
      </div>
    </footer>
  );
}
