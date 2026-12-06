import React from "react";
import styles from "./WhyUs.module.css";
import { Check } from "lucide-react";

export default function WhyUs() {
  const benefits = [
    {
      title: "Missed patient calls",
      description: "Give callers a professional response instead of an unanswered line or uncertain voicemail.",
    },
    {
      title: "Overloaded front-desk staff",
      description: "Add reception capacity so in-office staff can focus on patients and active workflows.",
    },
    {
      title: "Appointment scheduling delays",
      description: "Create a clearer process for appointment requests and scheduling follow-through.",
    },
    {
      title: "High receptionist staffing costs",
      description: "Explore flexible reception coverage without treating it as a full replacement for your in-house team.",
    },
    {
      title: "Unanswered after-hours calls",
      description: "Discuss approved coverage options for calls that arrive outside normal staff availability.",
    },
  ];

  const workflowPills = [
    "Live call answering",
    "Appointment support",
    "Patient reminders",
    "Overflow coverage",
    "After-hours options",
  ];

  const trustPoints = [
    "Human reception team",
    "Business-hours, overflow or after-hours coverage may be discussed separately",
    "Clinic-approved scripts and escalation procedures",
    "Access limited to responsibilities authorized by your clinic",
  ];

  return (
    <section className="section alt" id="about" aria-labelledby="why-title">
      <div className={`container ${styles.twoCol}`}>
        {/* Left Column: Practice Needs */}
        <div className={styles.leftCol}>
          <div>
            <div className="kicker">Why CareLine</div>
            <h2 id="why-title">A more supported front desk</h2>
            <p>
              Independent practices can lose patient opportunities when calls are missed or front-desk teams are overloaded. CareLine provides flexible virtual reception support around the workflows your practice approves.
            </p>
          </div>

          <div className={styles.benefitPanel}>
            {benefits.map((b, idx) => (
              <div key={idx} className={styles.benefit}>
                <span className={styles.tick} aria-hidden="true">
                  <Check size={16} strokeWidth={3} />
                </span>
                <div>
                  <b>{b.title}</b>
                  <span>{b.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Practical Partnership Card */}
        <div className={styles.quotePanel}>
          <div className={styles.quoteKicker}>Built around your practice</div>
          <h3>Human reception support shaped around clear clinic procedures.</h3>
          <p>
            CareLine’s reception team provides professional communication support under the scripts, workflows and escalation instructions approved by your practice. Business-hours, overflow and after-hours coverage are discussed as separate options so the final arrangement reflects your needs.
          </p>

          <ul className={styles.trustList} aria-label="CareLine trust and operating principles">
            {trustPoints.map((point) => (
              <li key={point}>
                <Check size={15} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className={styles.pillRow} aria-label="Practice capabilities">
            {workflowPills.map((pill, idx) => (
              <span key={idx} className={styles.pill}>
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
