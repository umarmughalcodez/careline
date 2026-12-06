"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import {
  additionalCoverage,
  billingConfig,
  pricingPlans,
  type CoverageCategory,
  type PricingPlan,
} from "@/lib/pricing";
import styles from "./Pricing.module.css";

function PlanCard({ plan }: { plan: PricingPlan }) {
  const hasPrice = plan.monthlyPrice !== null;

  return (
    <article className={`${styles.planCard} ${plan.popular ? styles.popular : ""}`}>
      {plan.popular && <span className={styles.popularBadge}>Popular</span>}

      <div className={styles.planHeader}>
        <span className={styles.planName}>{plan.name}</span>
        <h3>Reception coverage</h3>
      </div>

      <div className={styles.priceArea}>
        {hasPrice ? (
          <>
            <div className={styles.priceLine}>
              <strong>${plan.monthlyPrice?.toLocaleString("en-US")}</strong>
              <span>/ month</span>
            </div>
          </>
        ) : (
          <strong className={styles.quoteLabel}>Request a quote</strong>
        )}
        <p className={styles.billingLabel}>{billingConfig.billingLabel}</p>

        {plan.priceApprovalStatus === "proposed" && (
          <p className={styles.pendingLabel}>Proposed plan — final pricing pending approval</p>
        )}
      </div>

      <div className={styles.coverageDetails}>
        <div>
          <Clock3 size={17} aria-hidden="true" />
          <span><strong>{plan.dailyCoverageHours}</strong> hours/day</span>
        </div>
        <div>
          <CalendarDays size={17} aria-hidden="true" />
          <span><strong>{plan.weeklyCoverageHours}</strong> hours/week</span>
        </div>
      </div>

      <ul className={styles.featureList}>
        {plan.features.map((feature) => (
          <li key={feature}>
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        className={`${styles.planCta} ${plan.popular ? styles.popularCta : ""}`}
        href={`/contact?package=${plan.id}#form`}
      >
        <span>Request a Quote</span>
        <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}

export default function Pricing() {
  const [coverage, setCoverage] = useState<CoverageCategory>("5-days");
  const visiblePlans = pricingPlans.filter((plan) => plan.category === coverage);

  return (
    <section className="section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-head">
          <div className="kicker">CareLine pricing</div>
          <h2 id="pricing-title">Flexible reception coverage plans</h2>
          <p>
            Explore coverage levels designed around your clinic&apos;s agreed reception schedule. Final monthly pricing is confirmed before onboarding.
          </p>
        </div>

        <div className={styles.switchWrap}>
          <div
            className={styles.segmentedSwitch}
            role="radiogroup"
            aria-label="Coverage days per week"
          >
            <span
              aria-hidden="true"
              className={`${styles.switchIndicator} ${coverage === "7-days" ? styles.switchIndicatorRight : ""}`}
            />
            <button
              type="button"
              role="radio"
              aria-checked={coverage === "5-days"}
              tabIndex={coverage === "5-days" ? 0 : -1}
              className={`${styles.switchButton} ${coverage === "5-days" ? styles.switchActive : ""}`}
              onClick={() => setCoverage("5-days")}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  setCoverage("7-days");
                  if (event.currentTarget.nextElementSibling instanceof HTMLElement) {
                    event.currentTarget.nextElementSibling.focus();
                  }
                }
              }}
            >
              5 Days / Week
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={coverage === "7-days"}
              tabIndex={coverage === "7-days" ? 0 : -1}
              className={`${styles.switchButton} ${coverage === "7-days" ? styles.switchActive : ""}`}
              onClick={() => setCoverage("7-days")}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  setCoverage("5-days");
                  if (event.currentTarget.previousElementSibling instanceof HTMLElement) {
                    event.currentTarget.previousElementSibling.focus();
                  }
                }
              }}
            >
              7 Days / Week
            </button>
          </div>
        </div>

        <div className={styles.planGrid} key={coverage} aria-live="polite">
          {visiblePlans.map((plan) => <PlanCard key={plan.id} plan={plan} />)}
        </div>

        <p className={styles.extraNote}>
          Need more hours? Extra coverage is <strong>${additionalCoverage.proposedRatePerHour[coverage]}/hour</strong>, subject to availability.
        </p>
      </div>
    </section>
  );
}
