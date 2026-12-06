// import React from "react";
// import styles from "./Services.module.css";
// import { PhoneCall, CalendarDays, RefreshCw, CheckCircle2, ArrowRight } from "lucide-react";

// export default function Services() {
//   const services = [
//     {
//       id: "overflow",
//       type: "blue",
//       badge: "Overflow Support",
//       icon: <PhoneCall size={24} />,
//       title: "Overflow Reception",
//       description:
//         "Additional receptionist support for clinics whose existing front desk needs help during busy periods or peak call volumes.",
//       suitable: "Best for clinics with an existing front desk that needs occasional reception backup.",
//       features: [
//         "Peak-hour and call-volume overflow",
//         "Professional answer and message handling",
//         "Appointment and follow-up requests",
//         "Coverage confirmed for your agreed schedule",
//       ],
//       package: "overflow",
//     },
//     {
//       id: "dedicated",
//       type: "teal",
//       badge: "Regular Coverage",
//       icon: <CalendarDays size={24} />,
//       title: "Dedicated Business-Hours Reception",
//       description:
//         "Regular reception coverage during agreed business hours for practices needing consistent call and scheduling support.",
//       suitable: "Best for independent primary care, family medicine and specialty practices with predictable daytime needs.",
//       features: [
//         "Agreed weekday business-hours coverage",
//         "Consistent call-answer and scheduling support",
//         "Clinic-approved scripts and escalation paths",
//         "Dedicated staffing confirmed through final planning",
//       ],
//       package: "dedicated",
//     },
//     {
//       id: "extended",
//       type: "amber",
//       badge: "Extended Coverage",
//       icon: <RefreshCw size={24} />,
//       title: "Extended-Hours / 24-7 Reception",
//       description:
//         "Options for extended or around-the-clock coverage, with availability based on confirmed staffing and operational capacity.",
//       suitable: "Best for practices exploring evenings, weekends, after-hours or continuous coverage options.",
//       features: [
//         "Evening, weekend and after-hours options",
//         "Call-answer and message-handling workflows",
//         "Clinic-approved routing and escalation",
//         "Around-the-clock coverage only when capacity is confirmed",
//       ],
//       package: "extended",
//     },
//   ];

//   return (
//     <section className="section" id="services" aria-labelledby="services-title">
//       <div className="container">
//         <div className="section-head">
//           <div className="kicker">CareLine services</div>
//           <h2 id="services-title">Support every patient conversation</h2>
//           <p>
//             Give your independent practice flexible reception support for calls, appointments and follow-ups—built around your clinic’s approved workflows.
//           </p>
//         </div>

//         <div className={styles.servicesGrid}>
//           {services.map((item) => (
//             <article
//               key={item.id}
//               className={`${styles.serviceCard} ${
//                 item.type === "blue"
//                   ? styles.cardBlue
//                   : item.type === "teal"
//                   ? styles.cardTeal
//                   : styles.cardAmber
//               }`}
//             >
//               <div
//                 className={`${styles.iconbox} ${
//                   item.type === "teal"
//                     ? styles.iconboxTeal
//                     : item.type === "amber"
//                     ? styles.iconboxAmber
//                     : ""
//                 }`}
//               >
//                 {item.icon}
//               </div>

//               <span
//                 className={`${styles.badge} ${
//                   item.type === "blue"
//                     ? styles.badgeBlue
//                     : item.type === "teal"
//                     ? styles.badgeTeal
//                     : styles.badgeAmber
//                 }`}
//               >
//                 {item.badge}
//               </span>

//               <h3>{item.title}</h3>
//               <p>{item.description}</p>
//               <p className={styles.suitableClinic}>
//                 <strong>Suitable for:</strong> {item.suitable}
//               </p>

//               <ul className={styles.featureList}>
//                 {item.features.map((feature, idx) => (
//                   <li key={idx} className={styles.featureItem}>
//                     <CheckCircle2 size={16} className={styles.featureIcon} />
//                     <span>{feature}</span>
//                   </li>
//                 ))}
//               </ul>

//               <a
//                 className={styles.packageCta}
//                 href={`/contact?package=${item.package}#form`}
//               >
//                 <span>Request a Custom Quote</span>
//                 <ArrowRight size={15} aria-hidden="true" />
//               </a>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import styles from "./Services.module.css";
import {
  PhoneCall,
  CalendarDays,
  Clock3,
  Check,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    id: "overflow",
    type: "blue",
    badge: "Flexible Support",
    icon: <PhoneCall size={23} strokeWidth={1.8} />,
    title: "Overflow Reception",
    description:
      "Keep patient communication moving during busy periods with additional reception support when your front desk needs it.",
    suitable:
      "Practices with an existing team that needs extra support during peak hours.",
    features: [
      "Peak-hour call overflow",
      "Professional call and message handling",
      "Appointment and follow-up requests",
      "Coverage based on an agreed schedule",
    ],
    package: "overflow",
    number: "01",
  },
  {
    id: "dedicated",
    type: "teal",
    badge: "Regular Coverage",
    icon: <CalendarDays size={23} strokeWidth={1.8} />,
    title: "Business-Hours Reception",
    description:
      "Get consistent reception support throughout agreed business hours, helping your practice manage everyday patient communication.",
    suitable:
      "Independent primary care, family medicine and specialty practices.",
    features: [
      "Agreed weekday coverage",
      "Call answering and scheduling support",
      "Clinic-approved scripts",
      "Defined escalation procedures",
    ],
    package: "dedicated",
    number: "02",
  },
  {
    id: "extended",
    type: "amber",
    badge: "Extended Coverage",
    icon: <Clock3 size={23} strokeWidth={1.8} />,
    title: "Extended-Hours Reception",
    description:
      "Explore additional coverage options for evenings, weekends and after-hours patient communication.",
    suitable:
      "Practices exploring coverage beyond their regular business hours.",
    features: [
      "Evening and weekend options",
      "After-hours call handling",
      "Clinic-approved routing",
      "Availability confirmed in advance",
    ],
    package: "extended",
    number: "03",
  },
];

export default function Services() {
  return (
    <section
      className="section"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="section-head">
          <div className="kicker">HOW WE SUPPORT YOUR PRACTICE</div>
          <h2 id="services-title">
            Reception support that works around your practice.
          </h2>
          <p>
            From busy-hour backup to regular and extended coverage,
            find the right level of support for your clinic.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((item) => (
            <article
              key={item.id}
              className={`${styles.serviceCard} ${styles[item.type]}`}
            >
              <div className={styles.cardTop}>
                <div className={styles.iconbox} aria-hidden="true">
                  {item.icon}
                </div>
                <span className={styles.number}>{item.number}</span>
              </div>

              <span className={styles.badge}>{item.badge}</span>

              <h3>{item.title}</h3>

              <p className={styles.description}>
                {item.description}
              </p>

              <div className={styles.suitableClinic}>
                <span className={styles.suitableLabel}>
                  IDEAL FOR
                </span>
                <p>{item.suitable}</p>
              </div>

              <ul className={styles.featureList}>
                {item.features.map((feature) => (
                  <li key={feature}>
                    <span className={styles.checkIcon}>
                      <Check size={13} strokeWidth={2.5} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                className={styles.packageCta}
                href={`/contact?package=${item.package}#form`}
              >
                <span>Request a Custom Quote</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}