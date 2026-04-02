import React, { useState, useEffect, useRef } from 'react';
import styles from './Newsletter.module.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className={styles.newsletter} ref={sectionRef}>
      {/* Decorative arrows */}
      <div className={styles.arrowDeco}>
        <svg viewBox="0 0 160 100" width="160" height="100" fill="none">
          <path d="M20 20 Q60 10, 80 40 Q100 70, 140 60" stroke="#E8473F" strokeWidth="2" fill="none"/>
          <path d="M130 55 L140 60 L133 68" stroke="#E8473F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M20 50 Q60 40, 80 70 Q100 100, 140 90" stroke="#E8473F" strokeWidth="2" fill="none"/>
          <path d="M130 85 L140 90 L133 98" stroke="#E8473F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      {/* Purple blob */}
      <div className={styles.purpleBlob}></div>

      <div className={styles.container}>
        <div className={`${styles.content} ${styles.animatable}`}>
          {/* Floating name tag */}
          <div className={styles.nameTag}>
            <span>▶</span> Roshan Roy
          </div>

          <h2 className={styles.heading}>
            Subscribe to<br />
            our newsletter
          </h2>
          <p className={styles.subtext}>To make your stay special and even more memorable</p>

          {submitted ? (
            <div className={styles.successMsg}>
              🎉 Thank you for subscribing!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <button type="submit" className={styles.subscribeBtn}>
                Subscribe Now
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
