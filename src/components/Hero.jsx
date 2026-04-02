import React, { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

// Real uploaded photos + DiceBear placeholders for remaining
const avatarData = [
  { id: 1, src: '/assets/avatar1.png',  size: 90,  dy: 10  },
  { id: 2, src: '/assets/avatar2.png',  size: 116, dy: -16 },
  { id: 3, src: 'https://api.dicebear.com/7.x/personas/svg?seed=Chris&backgroundColor=b6e3f4',   size: 80,  dy: 6   },
  { id: 4, src: '/assets/avatar3.png',  size: 106, dy: -10 },
  { id: 5, src: 'https://api.dicebear.com/7.x/personas/svg?seed=Sam&backgroundColor=ffd5dc',     size: 94,  dy: 14  },
  { id: 6, src: '/assets/avatar4.png',  size: 114, dy: -12 },
  { id: 7, src: 'https://api.dicebear.com/7.x/personas/svg?seed=Jordan&backgroundColor=c0aede',  size: 84,  dy: 4   },
  { id: 8, src: 'https://api.dicebear.com/7.x/personas/svg?seed=Taylor&backgroundColor=ffdfbf',  size: 100, dy: -8  },
];

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add(styles.visible); }),
      { threshold: 0.05 }
    );
    heroRef.current?.querySelectorAll(`.${styles.animatable}`).forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.hero} id="home" ref={heroRef}>

      {/* Left decorative S-curve */}
      <div className={styles.decorLeft}>
        <svg width="70" height="210" viewBox="0 0 70 210" fill="none">
          <path d="M58 8 C18 35, 62 75, 18 108 C-8 128, 38 168, 58 195"
            stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M42 15 C8 42, 48 82, 12 112 C-12 132, 30 172, 45 198"
            stroke="#E8473F" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.75"/>
        </svg>
      </div>

      {/* Purple teardrop blob top-right */}
      <div className={styles.purpleBlob}></div>

      <div className={styles.container}>

        {/* Headline with green border box */}
        <div className={`${styles.headlineWrapper} ${styles.animatable}`}>
          <div className={styles.nameTagAdarsh}>Adarsh Kumar</div>
          <div className={styles.nameTagRoshan}>Roshan Roy</div>

          <div className={styles.greenBox}>
            <h1 className={styles.headline}>
              The thinkers and<br />
              doers were <em>changing</em><br />
              the status Quo with
            </h1>
          </div>
        </div>

        {/* Subtitle */}
        <p className={`${styles.subtitle} ${styles.animatable}`}>
          We are a team of strategists, designers communicators, researchers. Togeather,<br />
          we belive that progress only hghappens when you refuse to play things safe.
        </p>

        {/* Avatars */}
        <div className={`${styles.avatarRow} ${styles.animatable}`}>
          {avatarData.map((av, i) => (
            <div
              key={av.id}
              className={styles.avatarWrap}
              style={{
                width: av.size,
                height: av.size,
                transform: `translateY(${av.dy}px)`,
                animationDelay: `${0.4 + i * 0.07}s`,
              }}
            >
              <img src={av.src} alt={`team-${av.id}`} className={styles.avatarImg} />
            </div>
          ))}
        </div>

      </div>

      <div className={styles.peachBlob}></div>
    </section>
  );
};

export default Hero;
