import React, { useEffect, useRef } from 'react';
import styles from './Services.module.css';

const services = [
  {
    category: 'Office of multiple interest content',
    title: 'Colaborative & partnership',
  },
  {
    category: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    category: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
  },
];

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add(styles.visible);
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll(`.${styles.animatable}`);
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.services} id="services" ref={sectionRef}>
      <div className={styles.container}>
        {/* Wavy decoration */}
        <div className={styles.waveDeco}>
          <svg viewBox="0 0 200 100" width="200" height="60" fill="none">
            <path d="M10 50 Q50 10, 100 50 Q150 90, 190 50"
              stroke="#E8473F" strokeWidth="2" fill="none"/>
          </svg>
        </div>

        <div className={`${styles.headerRow} ${styles.animatable}`}>
          <h2 className={styles.heading}>
            What we <span className={styles.canHighlight}>can</span><br />
            offer <span className={styles.underlineOffer}>you!</span>
          </h2>
        </div>

        <div className={styles.servicesList}>
          {services.map((svc, i) => (
            <div
              key={i}
              className={`${styles.serviceRow} ${styles.animatable}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className={styles.separator}></div>
              <div className={styles.serviceContent}>
                <span className={styles.category}>{svc.category}</span>
                <h3 className={styles.serviceTitle}>{svc.title}</h3>
                <button className={styles.arrowBtn} aria-label="View service">
                  <span className={styles.arrow}>→</span>
                </button>
              </div>
            </div>
          ))}
          <div className={styles.separator}></div>
        </div>
      </div>
    </section>
  );
};

export default Services;
