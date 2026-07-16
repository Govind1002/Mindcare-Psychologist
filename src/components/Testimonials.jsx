import { useEffect, useRef } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
  { id: 'testi-1', initial: 'R', name: 'Rajesh & Sunita K.', location: 'Dwarka, New Delhi', text: '"Dr. Sharma saved our marriage. We were on the brink of divorce when a friend referred us to MindCare. After 8 sessions using the Gottman Method, we rediscovered each other. She truly transformed our relationship."' },
  { id: 'testi-2', initial: 'P', name: 'Pooja Mehta', location: 'Gurgaon, Haryana', text: '"My son was struggling with ADHD and school anxiety. After 3 months of therapy at MindCare, I saw a completely different child — confident, focused, and happy. Dr. Sharma is a true expert with children."' },
  { id: 'testi-3', initial: 'A', name: 'Anonymous', location: 'Noida, UP (Online Sessions)', text: '"After 10 years of alcohol dependency, Dr. Sharma\'s de-addiction program gave me my life back. The structured approach, follow-up support, and zero judgment created a safe space for real recovery."' },
  { id: 'testi-4', initial: 'S', name: 'Shruti Verma', location: 'Faridabad, Haryana', text: '"I was dealing with severe anxiety and panic attacks. After CBT sessions at MindCare, I feel like myself again. The online sessions were incredibly convenient and just as effective as in-person therapy."' },
  { id: 'testi-5', initial: 'N', name: 'Nidhi Arora', location: 'Rohini, Delhi', text: '"The trauma therapy helped me process years of suppressed pain. Dr. Sharma\'s EMDR approach was gentle yet deeply effective. I highly recommend MindCare to anyone struggling with past trauma."' },
  { id: 'testi-6', initial: 'V', name: 'Vikram & Family', location: 'Janakpuri, Delhi', text: '"Our family was in constant conflict. After family therapy sessions, we learned to listen and communicate with respect. Dr. Sharma has a gift for bringing families together."' },
];

export default function Testimonials() {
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
    <section className={styles.testimonials} id="testimonials">
      <div className="section-inner">
        <div className="section-header center">
          <div className="section-label"><i className="fas fa-quote-left"></i> Client Stories</div>
          <h2 className="section-title">What Our <span>Clients Say</span></h2>
          <p className="section-desc">Real stories from real people who've found healing, hope and happiness through MindCare.</p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={t.id} id={t.id} className={`${styles.card} fade-up`} ref={el => refs.current[i] = el}>
              <div className={styles.stars}>★★★★★</div>
              <p className={styles.text}>{t.text}</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initial}</div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.location}>{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
