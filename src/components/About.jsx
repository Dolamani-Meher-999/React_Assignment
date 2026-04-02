import React, { useEffect, useRef } from 'react';
import styles from './About.module.css';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add(styles.visible); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(`.${styles.animatable}`).forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.features} ref={sectionRef}>

      {/* ── FRAME 1: Tomorrow should be better than today ── */}
      <div className={`${styles.frame} ${styles.animatable}`}>

        {/* Left: text */}
        <div className={styles.bodyA}>
          <div className={styles.titleBlock}>
            {/* Green pill behind "today" */}
            <div className={styles.greenPill}></div>
            <h2 className={styles.heading}>
              Tomorrow should<br />
              be better than today
            </h2>
            {/* Yellow underline below heading */}
            <div className={styles.yellowUnderline}></div>
          </div>

          <p className={styles.bodyText}>
            We are a team of strategists, designers communicators, researchers.
            Togeather, we belive that progress only happens when you refuse
            to play things safe.
          </p>

          <div className={styles.readMoreRow}>
            <span className={styles.readMoreText}>Read more</span>
            <span className={styles.readMoreLine}></span>
          </div>
        </div>

        {/* Right: circle image */}
        <div className={`${styles.circleImgWrap} ${styles.animatable}`} style={{ transitionDelay: '0.2s' }}>
          <div className={styles.pinkBlob}></div>
          <div className={styles.redTriangleTopRight}></div>
          <div className={styles.nameTagKeshav}>Keshav Chauhan</div>
          <div className={styles.nameTagAdarsh}>Adarsh Kumar</div>
          <img src="/assets/meeting.png" alt="Meeting" className={styles.circleImg} />
        </div>
      </div>

      {/* Wavy red separator */}
      <div className={styles.wavySeparator}>
        <svg viewBox="0 0 1200 40" width="100%" height="40" preserveAspectRatio="none" fill="none">
          <path d="M0 20 Q150 2, 300 20 Q450 38, 600 20 Q750 2, 900 20 Q1050 38, 1200 20"
            stroke="#E8473F" strokeWidth="2" fill="none"/>
        </svg>
      </div>

      {/* ── FRAME 2: See how we can help you progress ── */}
      <div className={`${styles.frame} ${styles.frameReverse} ${styles.animatable}`} style={{ transitionDelay: '0.1s' }}>

        {/* Right: text (reversed layout so it appears right) */}
        <div className={styles.bodyB}>
          <div className={styles.titleBlock}>
            {/* Green pill behind "See" */}
            <div className={styles.greenPillB}></div>
            <h2 className={styles.heading}>
              See how we can<br />
              help you progress
            </h2>
            {/* Yellow underline */}
            <div className={styles.yellowUnderlineB}></div>
          </div>

          <p className={styles.bodyText}>
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>

          <div className={styles.readMoreRow}>
            <span className={styles.readMoreText}>Read more</span>
            <span className={styles.readMoreLine}></span>
          </div>
        </div>

        {/* Left: circle image */}
        <div className={`${styles.circleImgWrap} ${styles.animatable}`} style={{ transitionDelay: '0.25s' }}>
          <div className={styles.redTriangleBottomLeft}></div>
          <img src="/assets/working.png" alt="Working" className={styles.circleImg} />
        </div>
      </div>

    </section>
  );
};

export default About;
