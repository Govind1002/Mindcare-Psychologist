import { useEffect, useRef } from 'react';
import styles from './Services.module.css';

const services = [
  {
    id: 'service-marriage',
    icon: 'fas fa-heart',
    iconClass: 'iconTeal',
    title: 'Marriage & Couples Therapy',
    desc: 'Strengthen your relationship using the renowned Gottman Method. We address communication breakdowns, trust issues, and emotional distance to rebuild lasting bonds.',
    tags: ['Gottman Method', 'Pre-marital', 'Divorce Prevention'],
  },
  {
    id: 'service-child',
    icon: 'fas fa-child',
    iconClass: 'iconBlue',
    title: 'Child & Adolescent Psychology',
    desc: 'Expert support for learning disabilities, ADHD, behavioral issues, anxiety, and school-related challenges to help your child thrive academically and socially.',
    tags: ['ADHD', 'Learning Disability', 'Behavioral Issues'],
  },
  {
    id: 'service-deaddiction',
    icon: 'fas fa-hand-holding-heart',
    iconClass: 'iconPurple',
    title: 'De-Addiction & Recovery',
    desc: 'Structured, compassionate de-addiction programs for alcohol, drugs, and behavioral addictions using CBT and motivational interviewing techniques.',
    tags: ['Alcohol', 'Drug Addiction', 'Behavioral CBT'],
  },
  {
    id: 'service-trauma',
    icon: 'fas fa-brain',
    iconClass: 'iconOrange',
    title: 'Trauma & PTSD Therapy',
    desc: 'Heal from past trauma using specialized EMDR and trauma-focused CBT to reduce distressing symptoms and regain control of your life.',
    tags: ['EMDR', 'PTSD', 'Trauma-Focused CBT'],
  },
  {
    id: 'service-depression',
    icon: 'fas fa-cloud-sun',
    iconClass: 'iconPink',
    title: 'Depression & Anxiety',
    desc: 'Evidence-based treatment for depression, anxiety disorders, panic attacks, OCD, and phobias using CBT and mindfulness-based approaches.',
    tags: ['Depression', 'Anxiety', 'OCD'],
  },
  {
    id: 'service-family',
    icon: 'fas fa-users',
    iconClass: 'iconIndigo',
    title: 'Family Therapy',
    desc: 'Improve family dynamics, resolve conflicts, and build healthier communication patterns among all family members for a harmonious household.',
    tags: ['Family Conflict', 'Parenting', 'Communication'],
  },
];

export default function Services() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          observer.unobserve(e.target);
        }
      }),
      { threshold: 0.1 }
    );
    cardRefs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.services} id="services">
      <div className="section-inner">
        <div className="section-header center">
          <div className="section-label"><i className="fas fa-heart-pulse"></i> Our Specializations</div>
          <h2 className="section-title">Comprehensive <span>Mental Health</span> Services</h2>
          <p className="section-desc">We offer evidence-based therapy across a wide range of psychological concerns, tailored to each individual's unique needs.</p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((svc, i) => (
            <div
              key={svc.id}
              id={svc.id}
              className={`${styles.serviceCard} fade-up`}
              ref={el => cardRefs.current[i] = el}
            >
              <div className={`${styles.serviceIcon} ${styles[svc.iconClass]}`}>
                <i className={svc.icon}></i>
              </div>
              <h3 className={styles.serviceTitle}>{svc.title}</h3>
              <p className={styles.serviceDesc}>{svc.desc}</p>
              <div className={styles.serviceTags}>
                {svc.tags.map(tag => <span key={tag} className={styles.tag}>{tag}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
