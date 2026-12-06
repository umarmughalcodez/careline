import React from "react";
import styles from "./CtaBanner.module.css";
import { ArrowRight, Shield, Zap, Sparkles } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className={styles.cta} aria-label="Call to Action">
      <div className={`container ${styles.ctaContainer}`}>
        <h2>Plan reception support around your clinic.</h2>
        <p>
          Use a free 10-minute consultation to discuss your practice&apos;s call
          volume, scheduling needs and coverage options. This is a consultation
          request, not an automatically scheduled appointment.
        </p>
        <div className={styles.ctaActions}>
          <a className="btn white-btn" href="/contact#scheduler">
            <span>Request a Free 10-Minute Consultation</span>
            <ArrowRight size={16} />
          </a>
        </div>
        <div className={styles.trustList}>
          <div className={styles.trustItem}>
            <Shield size={14} color="#5eead4" />
            <span>Clinic-approved workflows</span>
          </div>
          <div className={styles.trustItem}>
            <Zap size={14} color="#5eead4" />
            <span>Flexible coverage options</span>
          </div>
          <div className={styles.trustItem}>
            <Sparkles size={14} color="#5eead4" />
            <span>Human reception support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
