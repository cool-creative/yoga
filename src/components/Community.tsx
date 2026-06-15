import Image from 'next/image';
import styles from '../css/Community.module.css';
import Appear from './Appear';

export default function Community() {
  return (
    <section className={styles.section} id="community">
      <div className="container">
        <Appear className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.label}>Testimonial</div>
          </div>
          <div className={styles.headerCenter}>
            <h2 className={styles.title}>Wellness from Our<br/>Thriving Community</h2>
            <div className={styles.navButtons}>
              {/* <button className={styles.navBtn}>←</button>
              <button className={styles.navBtn}>→</button> */}
            </div>
          </div>
          <div className={styles.headerRight}>
            <p className={styles.subtitle}>
              Hear what our community members are saying about their journey toward better health, wellness, and balance with FlexiZen.
            </p>
          </div>
        </Appear>

        <div className={styles.grid}>
          <Appear className={styles.largeCard}>
            <div className={styles.imageContainerLarge}>
              <Image src="/class-2.jpg" alt="Sophie R. doing yoga" fill className={styles.image} sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
            <div className={styles.testimonialCard}>
              <h3 className={styles.author}>Sophie R.</h3>
              <div className={styles.role}>Marketing Manager</div>
              <p className={styles.quote}>
                &quot;FlexiZen has completely transformed my mornings. The guided programs are perfect for someone like me who needs structure to stay consistent.&quot;
              </p>
            </div>
          </Appear>
          <Appear className={styles.smallCard} delay={0.1}>
            <Image src="/pose-3.jpg" alt="Community member meditating" fill className={styles.image} sizes="(max-width: 768px) 100vw, 33vw" />
          </Appear>
          <Appear className={styles.smallCard} delay={0.2}>
            <Image src="/class-1.jpg" alt="Community member doing pilates" fill className={styles.image} sizes="(max-width: 768px) 100vw, 33vw" />
          </Appear>
        </div>
      </div>
    </section>
  );
}
