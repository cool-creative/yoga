import Image from 'next/image';
import styles from '../css/Hero.module.css';
import Appear from './Appear';

export default function Hero() {
  return (
    <section className={styles.hero}>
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
        <Appear>
          <h1 className={styles.title}>
            Flow into — Peace<br/>
            One Pose at a Time
          </h1>
        </Appear>
        <Appear delay={0.1}>
          <p className={styles.subtitle}>
            Whether you are just beginning or mastering your journey, join<br/>
            our community for a transformative path toward well-being.
          </p>
        </Appear>
        <Appear delay={0.2}>
          <button className={styles.btnCTA}>
            14-Day Free Trial <span className={styles.btnIcon}>↗</span>
          </button>
        </Appear>
        
        <div className={styles.stats}>
          <Appear className={styles.statItem} delay={0.3}>
            <div className={styles.statNum}>10,000</div>
            <div className={styles.statLabel}>Happy Students</div>
          </Appear>
          <Appear className={styles.statItem} delay={0.4}>
            <div className={styles.statNum}>5,000+</div>
            <div className={styles.statLabel}>Classes Streamed Monthly</div>
          </Appear>
          <Appear className={styles.statItem} delay={0.5}>
            <div className={styles.statNum}>95%</div>
            <div className={styles.statLabel}>Member Satisfaction</div>
          </Appear>
        </div>
      </div>
    </section>
  );
}
