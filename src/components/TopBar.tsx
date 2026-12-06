import React from "react";
import styles from "./TopBar.module.css";
import { CalendarDays, ShieldCheck } from "lucide-react";

export default function TopBar() {
  return (
    <aside className={styles.topbar} aria-label="Quick announcements and office hours">
      <div className={`container ${styles.topbarContainer}`}>
        <div className={styles.leftGroup}>
          <span className={styles.liveBadge}>
            <span className={styles.liveBadgeDot}></span> Flexible Reception Coverage
          </span>
          <span className={styles.tagline}>
            Virtual receptionist for medical practices
          </span>
        </div>
        <div className={styles.rightGroup}>
          <span className={styles.serviceList}>
            Call coverage · Scheduling · Follow-ups
          </span>
          <span className={styles.divider}>|</span>
          <a href="/contact#scheduler" className={styles.contactLink}>
            <CalendarDays size={13} aria-hidden="true" />
            <span className={styles.phoneFull}>Free 10-minute consultation</span>
            <span className={styles.phoneShort}>Consultation</span>
          </a>
          <span className={styles.divider}>|</span>
          <span className={styles.trustItem}>
            <ShieldCheck size={14} color="#5eead4" aria-hidden="true" />
            <span className={styles.trustFull}>Clinic-approved workflows</span>
          </span>
        </div>
      </div>
    </aside>
  );
}