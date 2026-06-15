import styles from '../css/CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={styles.bgDecorations}>
        <div className={styles.circle1}></div>
        <div className={styles.circle2}></div>
        <div className={styles.circle3}></div>
      </div>
      
      <div className={`container ${styles.content}`}>
        <h2 className={styles.title}>Connect, Grow, and<br/>Thrive Together</h2>
        <p className={styles.subtitle}>
          Be part of a global community that embraces balance, strength, and mindfulness. Start<br/>
          your journey today and experience the support of like-minded individuals working towards<br/>
          their best selves.
        </p>
        <button className={styles.btn}>Browse Programs</button>
      </div>
    </section>
  );
}
