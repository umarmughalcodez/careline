"use client";

import React, { useState } from "react";
import styles from "./CoverageCalculator.module.css";
import { ArrowRight, Clock, Users, PhoneCall } from "lucide-react";

export default function CoverageCalculator() {
  const [weeklyCalls, setWeeklyCalls] = useState(250);
  const [providers, setProviders] = useState(2);
  const [coverageType, setCoverageType] = useState<"standard" | "overflow" | "extended">("standard");

  const averageCallMinutes = 5;
  const monthlyCallMinutes = weeklyCalls * 4.33 * averageCallMinutes;
  const estimatedCallLoad = weeklyCalls * 4.33;

  return (
    <section className={`section ${styles.calcSection}`} id="calculator" aria-label="Coverage and Resource Estimator">
      <div className="container">
        <div className="section-head">
          <div className="kicker">Interactive Practice Estimator</div>
          <h2>Estimate Your Clinic&apos;s Reception Coverage</h2>
          <p>Use your call volume and practice size to explore a starting coverage scope. No outcomes or savings are guaranteed.</p>
        </div>

        <div className={styles.calcCard}>
          <div className={styles.controlsColumn}>
            <div className={styles.controlGroup}>
              <div className={styles.controlHeader}>
                <label htmlFor="weeklyCalls" className={styles.controlLabel}>Estimated inbound calls per week</label>
                <span className={styles.controlValue}>{weeklyCalls} calls</span>
              </div>
              <input id="weeklyCalls" type="range" min="50" max="1000" step="25" value={weeklyCalls} onChange={(e) => setWeeklyCalls(Number(e.target.value))} className={styles.slider} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "#566b80" }}><span>50</span><span>500</span><span>1,000+</span></div>
              <small>Use a typical week of total incoming calls.</small>
            </div>

            <div className={styles.controlGroup}>
              <div className={styles.controlHeader}>
                <label htmlFor="providers" className={styles.controlLabel}>Practicing clinicians</label>
                <span className={styles.controlValue}>{providers} {providers === 1 ? "provider" : "providers"}</span>
              </div>
              <input id="providers" type="range" min="1" max="12" step="1" value={providers} onChange={(e) => setProviders(Number(e.target.value))} className={styles.slider} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "#566b80" }}><span>1</span><span>6</span><span>12+</span></div>
              <small>Helps show scope; it does not determine staffing automatically.</small>
            </div>

            <div className={styles.controlGroup}>
              <label className={styles.controlLabel}>Coverage model</label>
              <div className={styles.coverageTypeGrid}>
                <button type="button" className={`${styles.coverageBtn} ${coverageType === "standard" ? styles.active : ""}`} onClick={() => setCoverageType("standard")}><Clock size={16} /><span>Business hours</span><small>40 hrs / week model</small></button>
                <button type="button" className={`${styles.coverageBtn} ${coverageType === "overflow" ? styles.active : ""}`} onClick={() => setCoverageType("overflow")}><PhoneCall size={16} /><span>Peak overflow</span><small>5 hrs / week model</small></button>
                <button type="button" className={`${styles.coverageBtn} ${coverageType === "extended" ? styles.active : ""}`} onClick={() => setCoverageType("extended")}><Users size={16} /><span>Extended hours</span><small>40 hrs / week model</small></button>
              </div>
            </div>
          </div>

          <div className={styles.resultsColumn}>
            <div className={styles.resultsHeader}><span>Planning snapshot</span><h3>Illustrative monthly volume</h3></div>
            <div className={styles.statGrid}>
              <div className={styles.statBox}><strong>~{Math.round(estimatedCallLoad).toLocaleString()}</strong><span>calls per month</span></div>
              <div className={styles.statBox}><strong>~{(monthlyCallMinutes / 60).toFixed(1)} hrs</strong><span>at 5 minutes per call</span></div>
            </div>
            <div className={styles.recommendationBox}>
              <b>Starting scope:</b>
              <span>{coverageType === "overflow" ? "Explore a 20-hour monthly peak overflow arrangement (5 hours per week)." : coverageType === "extended" ? "Explore up to 160 monthly coverage hours (40 hours per week)." : "Explore up to 160 monthly coverage hours (40 hours per week)."}</span>
            </div>
            <p className={styles.disclaimer}>Illustrative estimate — actual results depend on your clinic&apos;s call volume, workflow and agreed coverage. Figures assume 4.33 weeks per month and 5 minutes per call; they are not predicted outcomes or staffing guarantees.</p>
            <a className="btn white-btn" href="/contact#form" style={{ width: "100%" }}><span>Request a consultation</span><ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
