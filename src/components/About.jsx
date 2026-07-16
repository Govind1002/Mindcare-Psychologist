import { useEffect, useRef } from 'react';
import styles from './About.module.css';

const qualifications = [
  { icon: 'fas fa-graduation-cap', title: 'M.Phil in Clinical Psychology', sub: 'NIMHANS, Bangalore (Premier Institute)' },
  { icon: 'fas fa-id-card', title: 'RCI Registered Psychologist', sub: 'Rehabilitation Council of India — A/21xxx' },
  { icon: 'fas fa-award', title: 'Gottman Method Certified', sub: 'Level 2 Gottman Couples Therapy Certification' },
  { icon: 'fas fa-hospital', title: 'Former Consultant — AIIMS', sub: 'Psychiatric Department, New Delhi' },
];

export default function About() {
  const fadeRefs = useRef([]);
  const addRef = (el) => { if (el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el); };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    fadeRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.about} id="about">
      <div className="section-inner">
        <div className={styles.aboutGrid}>
          {/* Image */}
          <div className={`${styles.aboutImgWrap} fade-up`} ref={addRef}>
            <div className={styles.aboutImgCard}>
              <img src="/doctor.png" alt="Dr. Preeti Sharma - RCI Registered Psychologist Delhi NCR" />
            </div>
            <div className={styles.aboutBadge}>
              <div className={styles.aboutBadgeNum}>25+</div>
              <div className={styles.aboutBadgeText}>Years of Clinical<br />Experience</div>
            </div>
          </div>

          {/* Content */}
          <div className={styles.aboutContent}>
            <div className={`section-label fade-up`} ref={addRef}><i className="fas fa-user-md"></i> About Dr. Preeti Sharma</div>
            <h2 className={`section-title fade-up`} ref={addRef}>Leading Psychologist in <span>Delhi NCR</span></h2>
            <p className={`section-desc fade-up`} ref={addRef}>
              With over 25 years of clinical experience, Dr. Preeti Sharma is an RCI-registered psychologist committed to providing evidence-based, compassionate mental health care. She has helped thousands of individuals, couples, and families transform their lives.
            </p>

            <div className={`${styles.qualifications} fade-up`} ref={addRef}>
              {qualifications.map((q, i) => (
                <div key={i} className={styles.qualItem}>
                  <div className={styles.qualIcon}><i className={q.icon}></i></div>
                  <div>
                    <div className={styles.qualTitle}>{q.title}</div>
                    <div className={styles.qualSub}>{q.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className={`${styles.aboutButtons} fade-up`} ref={addRef}>
              <a href="#contact" className="btn-primary" id="about-book-btn">
                <i className="fas fa-calendar-alt"></i> Book Appointment
              </a>
              <a href="tel:9891505501" className="btn-secondary" id="about-call-btn">
                <i className="fas fa-phone"></i> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
