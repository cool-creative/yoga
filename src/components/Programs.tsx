import Image from 'next/image';
import styles from '../css/Programs.module.css';
import Appear from './Appear';

const programs = [
  { title: "14-Day Beginner Yoga Journey", desc: "This program will introduce you to foundational yoga poses to build strength, flexibility and confidence.", img: "/pose-5.jpg" },
  { title: "30-Day Flexibility Challenge", desc: "Unlock deeper stretches and increase your mobility with our 30-day flexibility challenge designed for all levels.", img: "/pose-6.jpg" },
  { title: "Core Strength Yoga Program", desc: "A focused program to tone your core, improve your posture, and build strength through specific yoga sequences.", img: "/pose-1.jpg" }
];

export default function Programs() {
  return (
    <section className={styles.section} id="programs">
      <div className="container">
        <Appear className={styles.header}>
          <div className={styles.titleArea}>
            <div className={styles.label}>Programs</div>
            <h2 className={styles.title}>Join Guided Programs<br/>and Challenges</h2>
            <p className={styles.subtitle}>
              Embark on a journey of growth with our expertly designed programs and exciting challenges. From building core strength to mastering mindfulness, each path is tailored to guide and inspire you.
            </p>
            <button className={styles.btn}>Browse Programs</button>
          </div>
          <div className={styles.tags}>
            <span className={styles.tag}>Yoga</span>
            <span className={styles.tag}>Meditation</span>
            <span className={styles.tag}>Pilates</span>
          </div>
        </Appear>

        <div className={styles.grid}>
          {programs.map((item, idx) => (
            <Appear key={idx} className={styles.card} delay={idx * 0.1}>
              <div className={styles.imageContainer}>
                <Image src={item.img} alt={item.title} fill className={styles.image} sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={styles.overlay}></div>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.desc}</p>
              </div>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
