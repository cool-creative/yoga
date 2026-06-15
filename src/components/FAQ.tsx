import styles from '../css/FAQ.module.css';
import Appear from './Appear';

const faqs = [
  // change this for a yoga website question answers
  { q: "What is the best yoga style for beginners?", a: "Vinyasa yoga is a great starting point as it combines flowing movements with breath control." },
  { q: "Do I need any special equipment?", a: "A yoga mat is recommended, but beyond that, comfortable clothing that allows free movement is all you need." },
  { q: "Can I practice yoga if I have injuries?", a: "Many people find yoga therapeutic for injuries, but it's crucial to inform your instructor about any conditions so they can offer modifications." },
  { q: "How often should I practice yoga?", a: "Consistency is more important than duration. Even 20-30 minutes a few times a week can bring significant benefits." },
  { q: "Is yoga expensive?", a: "Not necessarily! Besides studio memberships, there are countless free resources like YouTube channels and apps for home practice." }
];

export default function FAQ() {
  return (
    <section className={styles.faq}>
      <div className="container">
        <Appear>
          <div className={styles.subtitle}>FAQ</div>
          <h2 className={styles.title}>Frequently Asked Questions</h2>
        </Appear>
        <div className={styles.list}>
          {faqs.map((faq, idx) => (
            <Appear key={idx} className={styles.item} delay={idx * 0.08}>
              <h3 className={styles.question}>{faq.q}</h3>
              <p className={styles.answer}>{faq.a}</p>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
