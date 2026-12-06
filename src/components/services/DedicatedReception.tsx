import { CalendarDays, Check } from "lucide-react";
import styles from "../Services.module.css";

export default function DedicatedReception() {
  return (
    <article className={`${styles.serviceCard} ${styles.dedicatedCard}`}>
      <div className={styles.cardTop}>
        <span className={styles.iconWrap}><CalendarDays size={22} aria-hidden="true" /></span>
        <span className={`${styles.serviceBadge} ${styles.tealBadge}`}>Regular coverage</span>
      </div>

      <h3>Business-Hours Reception</h3>
      <p className={styles.cardLead}>A steady, consistent voice every weekday.</p>

      <ul className={styles.featureList}>
        {[
          "Agreed weekday call coverage",
          "Appointment scheduling",
          "Clinic-approved workflows",
        ].map((feature) => (
          <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>
        ))}
      </ul>
    </article>
  );
}
