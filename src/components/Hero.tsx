"use client";

import React, { useState } from "react";
import { FlipWords } from "./FlipWords";
import styles from "./Hero.module.css";
import {
  PhoneCall,
  Calendar,
  RotateCw,
  ArrowRight,
  CheckCircle2,
  Info,
  Phone,
} from "lucide-react";

interface ActivityItem {
  id: string;
  icon: "call" | "calendar" | "follow";
  title: string;
  subtitle: string;
  detail: string;
}

export default function Hero() {
  const [selectedActivity, setSelectedActivity] = useState<string>("call");

  const activities: ActivityItem[] = [
    {
      id: "call",
      icon: "call",
      title: "Inbound call handling",
      subtitle: "Answer and route calls",
      detail: "Calls are answered professionally and handled according to the clinic’s approved scripts and escalation procedures.",
    },
    {
      id: "calendar",
      icon: "calendar",
      title: "Appointment requests",
      subtitle: "Support scheduling requests",
      detail: "Appointment requests are handled using the clinic’s approved scheduling process and communication rules.",
    },
    {
      id: "follow",
      icon: "follow",
      title: "Follow-up coordination",
      subtitle: "Reminders, recall lists and messages",
      detail: "Routine reminders and follow-up tasks can be organized around the clinic’s established procedures.",
    },
  ];

  return (
    <section className={styles.hero} id="home" aria-label="Hero Section">
      <div className={`container ${styles.heroGrid}`}>
        {/* Left Column: Copy & Actions */}
        <div className={styles.heroContent}>
          <div className="eyebrow">
            <span className="dot" aria-hidden="true"></span>
            <span>VIRTUAL RECEPTION SUPPORT FOR U.S. CLINICS</span>
          </div>

          <h1 className={styles.heroHeading}>
            Never Miss Another
            <br />
            <FlipWords
              words={["Patient Call.", "New Patient.",  "Patient Follow-Up.", "Appointment.", "Patient Query.", ]}
            />
          </h1>

          <p className={styles.heroLead}>
            <strong>Professional virtual receptionist support for U.S. medical practices.</strong>{" "}
            From inbound call support and scheduling assistance to reminder workflows and coverage options, availability and responsibilities are confirmed for each clinic arrangement.
          </p>

          <div className={styles.actions}>
            <a className="btn" href="/contact#scheduler">
              <span>Book Your Free 10-Minute Consultation</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="btn secondary" href="#services">
              <span>Explore services</span>
            </a>
          </div>

          <div className={styles.micro}>
            <span className={styles.microItem}>
              <CheckCircle2 size={15} color="var(--teal)" aria-hidden="true" />
              <span>Human Reception Support</span>
            </span>
            <span className={styles.microDot} aria-hidden="true"></span>
            <span className={styles.microItem}>
              <CheckCircle2 size={15} color="var(--teal)" aria-hidden="true" />
              <span>Flexible Coverage</span>
            </span>
            <span className={styles.microDot} aria-hidden="true"></span>
            <span className={styles.microItem}>
              <CheckCircle2 size={15} color="var(--teal)" aria-hidden="true" />
              <span>Clinic-Approved Workflows</span>
            </span>
          </div>
        </div>

        {/* Right Column: Hero Art & Live Interactive Reception Dashboard */}
        <div className={styles.heroArt} aria-label="Interactive Reception Dashboard">
          <div className={styles.orb} aria-hidden="true"></div>

          {/* Top Floating Badge */}
          <div className={`${styles.floatCard} ${styles.floatTwo} ${styles.floatAnimation}`}>
            <div className={styles.floatIcon}>
              <Phone size={18} />
            </div>
            <div>
              <b>Call support</b>
              <span>Professional patient communication</span>
            </div>
          </div>

          {/* Reception Dashboard Card */}
          <div className={styles.dashboard}>
            <div className={styles.dashHead}>
              <div>
                <div className={styles.dashTitle}>Reception support</div>
                <div className={styles.dashSub}>Illustrative service preview</div>
              </div>
              <span className={styles.liveTag}>
                <span className={styles.liveTagDot}></span> CARELINE
              </span>
            </div>

            <div className={styles.metricRow}>
              <div className={styles.metric}>
                <strong>Live</strong>
                <span>Human call answering</span>
              </div>
              <div className={styles.metric}>
                <strong>Flexible</strong>
                <span>Clinic coverage options</span>
              </div>
            </div>

            <div className={styles.callList} role="list" aria-label="Reception support activities">
              {activities.map((item) => {
                const isActive = selectedActivity === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    className={`${styles.callItem} ${isActive ? styles.active : ""}`}
                    onClick={() => setSelectedActivity(item.id)}
                    aria-pressed={isActive}
                    aria-label={`View details for ${item.title}`}
                  >
                    <div
                      className={`${styles.callIcon} ${
                        item.icon === "calendar"
                          ? styles.callIconCalendar
                          : item.icon === "follow"
                          ? styles.callIconFollow
                          : ""
                      }`}
                    >
                      {item.icon === "call" && <PhoneCall size={18} />}
                      {item.icon === "calendar" && <Calendar size={18} />}
                      {item.icon === "follow" && <RotateCw size={18} />}
                    </div>
                    <div className={styles.callInfo}>
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </div>
                    <span className={styles.callCheck} title="Supported service">✓</span>
                  </button>
                );
              })}
            </div>

            {/* Click-to-view Activity Detail */}
            {selectedActivity && (
              <div className={styles.activityDetail} aria-live="polite">
                <div className={styles.activityDetailHeader}>
                  <Info size={14} color="var(--blue)" />
                  <span>Illustrative workflow</span>
                </div>
                <p>{activities.find((a) => a.id === selectedActivity)?.detail}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}