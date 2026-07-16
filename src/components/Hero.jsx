import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const fadeRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    fadeRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const addRef = (el) => { if (el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el); };

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.heroInner}>
        {/* Content */}
        <div className={styles.heroContent}>
          <div className={`${styles.heroBadge} fade-up`} ref={addRef}>
            <i className="fas fa-star"></i>
            RCI Registered | 25+ Years Experience
          </div>

          <h1 className={`${styles.heroTitle} fade-up`} ref={addRef}>
            Your Path to<br /><span>Mental Wellness</span><br />Starts Here
          </h1>

          <p className={`${styles.heroDesc} fade-up`} ref={addRef}>
            Expert psychological care in Dwarka, Delhi NCR. We specialize in marriage counseling,
            child psychology, de-addiction therapy, and trauma healing — helping you and your
            family live a healthier, happier life.
          </p>

          <div className={`${styles.heroStats} fade-up`} ref={addRef}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>25+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>5000+</span>
              <span className={styles.statLabel}>Clients Helped</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>98%</span>
              <span className={styles.statLabel}>Satisfaction Rate</span>
            </div>
          </div>

          <div className={`${styles.heroButtons} fade-up`} ref={addRef}>
            <a href="#contact" className="btn-primary" id="hero-book-btn">
              <i className="fas fa-calendar-alt"></i> Book Free Consultation
            </a>
            <a href="tel:9891505501" className="btn-secondary" id="hero-call-btn">
              <i className="fas fa-phone"></i> Call: 9891505501
            </a>
          </div>
        </div>

        {/* Image */}
        <div className={`${styles.heroImgWrap} fade-up`} ref={addRef}>
          <div className={styles.heroImgCard}>
            <img src="/hero.png" alt="MindCare Psychological Services Delhi NCR" />
          </div>
          <div className={`${styles.heroFloatCard} ${styles.card1}`}>
            <div className={`${styles.floatIcon} ${styles.green}`}><i className="fas fa-shield-alt"></i></div>
            <div>
              <div className={styles.floatTextMain}>100% Confidential</div>
              <div className={styles.floatTextSub}>Safe & Private Sessions</div>
            </div>
          </div>
          <div className={`${styles.heroFloatCard} ${styles.card2}`}>
            <div className={`${styles.floatIcon} ${styles.orange}`}><i className="fas fa-video"></i></div>
            <div>
              <div className={styles.floatTextMain}>Online Sessions</div>
              <div className={styles.floatTextSub}>Available Pan-India</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
