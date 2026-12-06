import { Check, Clock3 } from "lucide-react";
import styles from "../Services.module.css";

export default function ExtendedReception() {
  return (
    <article className={`${styles.serviceCard} ${styles.extendedCard}`}>
      <div className={styles.cardTop}>
        <span className={styles.iconWrap}><Clock3 size={22} aria-hidden="true" /></span>
        <span className={`${styles.serviceBadge} ${styles.amberBadge}`}>Flexible coverage</span>
      </div>

      <h3>Extended-Hours Reception</h3>
      <p className={styles.cardLead}>Evenings, weekends and after-hours support.</p>

      <ul className={styles.featureList}>
        {[
          "Evening and weekend options",
          "After-hours message handling",
          "Routing and escalation",
        ].map((feature) => (
          <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>
        ))}
      </ul>
    </article>
  );
}
