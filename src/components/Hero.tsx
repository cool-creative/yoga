import Image from 'next/image';
import styles from '../css/Hero.module.css';

export default function Hero() {
  return (
    <section className={`${styles.hero} animate-fade-in-up`}>
      <div className={styles.imageWrapper}>
        <Image 
          src="/class-2.jpg" 
          alt="Yoga pose background" 
          fill 
          priority
          className={styles.bgImage}
        />
        <div className={styles.overlay}></div>
      </div>
      
      <div className={`container ${styles.content}`}>
        <h1 className={styles.title}>
          Flow into — Peace<br/>
          One Pose at a Time
        </h1>
        <p className={styles.subtitle}>
          Whether you are just beginning or mastering your journey, join<br/>
          our community for a transformative path toward well-being.
        </p>
        <button className={styles.btnCTA}>
          14-Day Free Trial <span className={styles.btnIcon}>↗</span>
        </button>
        
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <div className={styles.statNum}>10,000</div>
            <div className={styles.statLabel}>Happy Students</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNum}>5,000+</div>
            <div className={styles.statLabel}>Classes Streamed Monthly</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNum}>95%</div>
            <div className={styles.statLabel}>Member Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}
