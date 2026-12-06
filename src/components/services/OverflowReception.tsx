import { Check, PhoneCall } from "lucide-react";
import styles from "../Services.module.css";

export default function OverflowReception() {
  return (
    <article className={`${styles.serviceCard} ${styles.overflowCard}`}>
      <div className={styles.cardTop}>
        <span className={styles.iconWrap}><PhoneCall size={22} aria-hidden="true" /></span>
        <span className={`${styles.serviceBadge} ${styles.blueBadge}`}>On-demand</span>
      </div>

      <h3>Overflow Reception</h3>
      <p className={styles.cardLead}>Backup support for your busiest hours.</p>

      <ul className={styles.featureList}>
        {[
          "Peak-hour call handling",
          "Appointment requests",
          "Messages and follow-ups",
        ].map((feature) => (
          <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>
        ))}
      </ul>
    </article>
  );
}
