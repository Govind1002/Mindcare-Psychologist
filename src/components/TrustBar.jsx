import styles from './TrustBar.module.css';

const trustItems = [
  { icon: 'fas fa-certificate', text: 'RCI Registered Psychologist' },
  { icon: 'fas fa-user-md', text: 'M.Phil Clinical Psychology (NIMHANS)' },
  { icon: 'fas fa-map-marker-alt', text: 'Dwarka, New Delhi' },
  { icon: 'fas fa-clock', text: 'Mon–Sat: 10 AM – 7 PM' },
  { icon: 'fas fa-phone-alt', text: '9891505501' },
];

export default function TrustBar() {
  return (
    <div className={styles.trustBar} id="trust-bar">
      <div className={styles.trustInner}>
        {trustItems.map((item, i) => (
          <div key={i} className={styles.trustItem}>
            <i className={item.icon}></i>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
