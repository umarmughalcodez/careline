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
"use client";

import OverflowReception from "@/components/services/OverflowReception";
import DedicatedReception from "@/components/services/DedicatedReception";
import ExtendedReception from "@/components/services/ExtendedReception";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <div className="kicker">CareLine services</div>
          <h2 id="services-title">Reception support for every kind of day</h2>
          <p>
            Flexible call and appointment support, shaped around your clinic&apos;s approved workflows and agreed schedule.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          <OverflowReception />
          <DedicatedReception />
          <ExtendedReception />
        </div>

        <p className={styles.servicesNote}>
          Coverage and staffing are confirmed around your clinic&apos;s needs before onboarding.
        </p>
      </div>
    </section>
  );
}
