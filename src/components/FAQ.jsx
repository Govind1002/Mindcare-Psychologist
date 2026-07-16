import { useState, useEffect, useRef } from 'react';
import styles from './FAQ.module.css';

const faqs = [
  { id: 'faq-1', q: 'What is the cost of a therapy session at MindCare?', a: 'Session fees vary based on the type of therapy and duration. Individual therapy starts from ₹1,500 per session, couples therapy from ₹2,500, and family therapy from ₹3,000. We also offer concessional rates for students. Please call us for the latest fee structure.' },
  { id: 'faq-2', q: 'Is therapy completely confidential?', a: 'Yes, absolutely. All sessions and personal information shared with our psychologists are strictly confidential. We comply with ethical standards set by the Rehabilitation Council of India (RCI) and the American Psychological Association (APA).' },
  { id: 'faq-3', q: 'Do you offer online therapy sessions?', a: 'Yes! We offer secure, confidential video therapy sessions via Google Meet or Zoom for clients across India. Online sessions are just as effective as in-person therapy and offer the added comfort of attending from your own home.' },
  { id: 'faq-4', q: 'How many sessions will I need?', a: 'The number of sessions depends on your specific needs and goals. Some clients see significant improvement in 6–8 sessions, while others benefit from ongoing therapy over several months. We will discuss a personalized treatment plan during your first consultation.' },
  { id: 'faq-5', q: 'Do you treat children and teenagers?', a: 'Yes. We specialize in child and adolescent psychology, providing therapy for children aged 4 and above. We address ADHD, learning disabilities, behavioral issues, school anxiety, depression, and more. Parent counseling is also included in the process.' },
  { id: 'faq-6', q: 'What is the de-addiction program like?', a: 'Our de-addiction program is a structured outpatient program using CBT, motivational interviewing, and relapse prevention strategies. It includes individual therapy, family counseling, and ongoing support. We do not use medication — it is a purely psychological, counseling-based program.' },
];

export default function FAQ() {
  const [activeIdx, setActiveIdx] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  const toggle = (i) => setActiveIdx(activeIdx === i ? null : i);

  return (
    <section className={styles.faq} id="faq">
      <div className="section-inner">
        <div className={`section-header center fade-up`} ref={headerRef}>
          <div className="section-label"><i className="fas fa-question-circle"></i> FAQs</div>
          <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
          <p className="section-desc">Answers to the most common questions we receive from new clients.</p>
        </div>

        <div className={styles.faqInner}>
          {faqs.map((f, i) => (
            <div key={f.id} id={f.id} className={`${styles.faqItem} ${activeIdx === i ? styles.active : ''}`}>
              <div className={styles.faqQuestion} onClick={() => toggle(i)}>
                <span>{f.q}</span>
                <div className={styles.faqIcon}><i className="fas fa-plus"></i></div>
              </div>
              <div className={styles.faqAnswer} style={{ maxHeight: activeIdx === i ? '300px' : '0' }}>
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
