import Image from 'next/image';
import styles from '../css/Classes.module.css';
import Appear from './Appear';

const classesFeatures = [
  { icon: '✨', title: 'Styles Tailored for You', desc: 'From energizing vinyasa to calming yin, we have a style for you.' },
  { icon: '🕒', title: 'Yoga Anytime, Anywhere', desc: 'Start your day with a brisk morning session or wind down in the evening.' },
  { icon: '🎓', title: 'Expert Instructors', desc: 'Learn and grow with our team of passionate, certified instructors.' },
  { icon: '📱', title: 'Flexibility on the Go', desc: 'Download your favorite classes and practice anywhere with our app.' }
];

export default function Classes() {
  return (
    <section className={styles.section} id="classes">
      <div className={styles.imageWrapper}>
        <Image src="/pose-4.jpg" alt="Classes background" fill className={styles.bgImage} sizes="100vw" />
        <div className={styles.overlay}></div>
      </div>
      
      <div className={`container ${styles.content}`}>
        <Appear className={styles.header}>
          <div className={styles.label}>Classes</div>
          <h2 className={styles.title}>Classes for Every Level<br/>and Intention</h2>
          <div className={styles.headerRow}>
            <p className={styles.subtitle}>
              Whether you are here to find peace, push your physical boundaries or find a deeper connection within yourself, we have options that fit seamlessly into your schedule and support your wellness.
            </p>
            <button className={styles.btn}>Browse Classes</button>
          </div>
        </Appear>

        <div className={styles.grid}>
          {classesFeatures.map((item, idx) => (
            <Appear key={idx} className={styles.card} delay={idx * 0.1}>
              <div className={styles.icon}>{item.icon}</div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
