import React, { useState, useEffect, useRef } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    text: "Elementum delivered the site with in the timeline as they requested. In the end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasnt used, which have also proved to be easy to use and reliable",
    name: "Alex Johnson",
    role: "Product Manager",
    initials: "AJ",
    color: "#E8473F",
  },
  {
    text: "Working with Elementum was a transformative experience. Their strategic thinking and design execution exceeded every expectation we had. The team brought creativity and professionalism to every step of our project.",
    name: "Maria Santos",
    role: "Creative Director",
    initials: "MS",
    color: "#7B2FBE",
  },
  {
    text: "The results speak for themselves — within three weeks of launch, our engagement metrics doubled. Elementum's approach to communication and research made them an invaluable partner.",
    name: "David Park",
    role: "CEO, Techwave",
    initials: "DP",
    color: "#4CAF50",
  },
];

const sideAvatars = [
  { initials: 'KR', color: '#E8473F', size: 56 },
  { initials: 'SA', color: '#4CAF50', size: 44 },
  { initials: 'TN', color: '#FF9800', size: 72 },
  { initials: 'MP', color: '#7B2FBE', size: 52 },
  { initials: 'JL', color: '#2196F3', size: 80 },
  { initials: 'RK', color: '#E8473F', size: 60 },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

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
    <section className={styles.testimonials} ref={sectionRef} id="studio">
      <div className={styles.container}>
        <div className={`${styles.header} ${styles.animatable}`}>
          <h2 className={styles.heading}>
            What our customer<br />
            says <span className={styles.aboutUnderline}>About Us</span>
          </h2>
        </div>

        <div className={`${styles.layout} ${styles.animatable}`}>
          {/* Left avatars */}
          <div className={styles.leftAvatars}>
            {sideAvatars.slice(0, 3).map((av, i) => (
              <div key={i} className={styles.sideAvatar} style={{ animationDelay: `${i * 0.3}s` }}>
                <div
                  className={styles.avatarCircle}
                  style={{ width: av.size, height: av.size, background: av.color }}
                >
                  {av.initials}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial card */}
          <div className={styles.cardWrapper}>
            <div className={styles.card} key={active}>
              <div className={styles.quoteIconLeft}>"</div>
              <p className={styles.quoteText}>{testimonials[active].text}</p>
              <div className={styles.quoteIconRight}>"</div>
            </div>

            {/* Dots */}
            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right avatars */}
          <div className={styles.rightAvatars}>
            {sideAvatars.slice(3).map((av, i) => (
              <div key={i} className={styles.sideAvatar} style={{ animationDelay: `${i * 0.3}s` }}>
                <div
                  className={styles.avatarCircle}
                  style={{ width: av.size, height: av.size, background: av.color }}
                >
                  {av.initials}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
