import Image from 'next/image';
import styles from '../css/HealthyPartner.module.css';
import Appear from './Appear';

const features = [
  { title: "Yoga", desc: "Experience mindful movement practices that integrate your body, mind and spirit.", img: "/class-1.jpg" },
  { title: "Meditation", desc: "Practice mindfulness and breathing exercises to help you cultivate a calm mind.", img: "/pose-2.jpg" },
  { title: "Pilates", desc: "Strengthen your core with our low-impact Pilates classes designed to improve flexibility.", img: "/class-2.jpg" },
  { title: "Guided Programs", desc: "Whether you want beyond just working up a sweat, our programs can get you there.", img: "/pose-3.jpg" },
];

export default function HealthyPartner() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Appear className={styles.header}>
          <div className={styles.label}>What We Do</div>
          <h2 className={styles.title}>Your Healthy Partner</h2>
          <p className={styles.subtitle}>
            Our online yoga, meditation, Pilates, and guided wellness programs are<br/>
            designed to support you at every stage of your wellness journey.
          </p>
          <button className={styles.btn}>See All Classes</button>
        </Appear>

        <div className={styles.grid}>
          {features.map((item, idx) => (
            <Appear key={idx} className={styles.card} delay={idx * 0.1}>
              <div className={styles.imageContainer}>
                <Image src={item.img} alt={item.title} fill className={styles.image} sizes="(max-width: 768px) 100vw, 25vw" />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
