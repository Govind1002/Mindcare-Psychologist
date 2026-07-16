import { useEffect, useRef } from 'react';
import styles from './WhyUs.module.css';

const reasons = [
  { id: 'why-1', icon: 'fas fa-certificate', title: 'RCI Certified & Licensed', desc: 'All therapists are RCI-registered with verified qualifications. You receive care from a recognized, accountable professional.' },
  { id: 'why-2', icon: 'fas fa-lock', title: 'Strict Confidentiality', desc: 'Every session is completely private and confidential. Your personal stories and struggles stay between you and your therapist.' },
  { id: 'why-3', icon: 'fas fa-flask', title: 'Evidence-Based Methods', desc: 'We use only scientifically proven therapeutic approaches — CBT, EMDR, Gottman Method — for measurable, lasting improvements.' },
  { id: 'why-4', icon: 'fas fa-laptop-medical', title: 'In-Person & Online Sessions', desc: 'Visit our Dwarka clinic or connect securely from home via video call. Flexible scheduling for busy lifestyles.' },
];

export default function WhyUs() {
  const refs = useRef([]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    refs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.why} id="why">
      <div className="section-inner">
        <div className="section-header center">
          <div className="section-label"><i className="fas fa-star"></i> Why MindCare</div>
          <h2 className="section-title">Why Families Trust <span>MindCare</span></h2>
          <p className="section-desc">We combine decades of clinical expertise with a warm, judgment-free environment to deliver real, lasting results.</p>
        </div>
        <div className={styles.whyGrid}>
          {reasons.map((r, i) => (
            <div key={r.id} id={r.id} className={`${styles.whyCard} fade-up`} ref={el => refs.current[i] = el}>
              <div className={styles.whyIcon}><i className={r.icon}></i></div>
              <h3 className={styles.whyTitle}>{r.title}</h3>
              <p className={styles.whyDesc}>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
