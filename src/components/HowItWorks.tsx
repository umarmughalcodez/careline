// "use client";

// import React, { useState } from "react";
// import styles from "./HowItWorks.module.css";
// import { MessageSquareText, FileCheck, Rocket, Check, ArrowRight, RotateCcw } from "lucide-react";

// const demoSteps = [
// 	{
// 		speaker: "Receptionist",
// 		title: "Incoming call",
// 		text: "Thank you for calling Maple Grove Family Clinic. This is Alex. How may I help you today?",
// 		detail: "The receptionist starts with a professional greeting and asks for the caller’s request.",
// 	},
// 	{
// 		speaker: "Fictional patient",
// 		title: "Appointment request",
// 		text: "Hi, I’d like to request a follow-up appointment next week.",
// 		detail: "No symptoms or medical details are requested. The interaction remains administrative.",
// 	},
// 	{
// 		speaker: "Receptionist",
// 		title: "Collect necessary details",
// 		text: "I can collect your name and preferred time. Your clinic instructions determine whether I can offer an appointment or send it for review.",
// 		detail: "Only the minimum details needed for the approved workflow are collected.",
// 	},
// 	{
// 		speaker: "Receptionist",
// 		title: "Route the request",
// 		text: "I’ll route this fictional request to the clinic’s scheduling team for review and next-day confirmation.",
// 		detail: "This example uses a fictional clinic-approved routing step. No real database or EHR is used.",
// 	},
// ];

// export default function HowItWorks() {
// 	const [demoStep, setDemoStep] = useState(-1);

// 	const steps = [
// 		{
// 			num: "STEP 01",
// 			icon: <MessageSquareText size={20} />,
// 			title: "Tell us about your clinic",
// 			description:
// 				"In a 10-minute consultation, discuss call volume, coverage needs and the patient requests your team manages.",
// 			deliverable: "Free 10-minute practice consultation",
// 		},
// 		{
// 			num: "STEP 02",
// 			icon: <FileCheck size={20} />,
// 			title: "Agree on the workflow",
// 			description:
// 				"Work with your team to document approved scripts, scheduling procedures, escalation rules and coverage hours.",
// 			deliverable: "Clinic-approved workflow and coverage plan",
// 		},
// 		{
// 			num: "STEP 03",
// 			icon: <Rocket size={20} />,
// 			title: "Launch a proposed pilot",
// 			description:
// 				"A 14-day calibration review may follow if confirmed in the agreed service arrangement.",
// 			deliverable: "14-day pilot only if confirmed",
// 		},
// 	];

// 	return (
// 		<section className="section" id="how" aria-labelledby="how-title">
// 			<div className="container">
// 				<div className="section-head">
// 					<div className="kicker">Simple process</div>
// 					<h2 id="how-title">From discovery to an agreed pilot</h2>
// 					<p>
// 						Understand the process, approve the workflow and consider a focused
// 						trial if confirmed.
// 					</p>
// 				</div>

// 				<div className={styles.stepsGrid}>
// 					{steps.map((step, idx) => (
// 						<div key={idx} className={styles.stepCard}>
// 							<div className={styles.stepTop}>
// 								<span className={styles.stepNum}>{step.num}</span>
// 								<div className={styles.stepIcon}>{step.icon}</div>
// 							</div>

// 							<h3>{step.title}</h3>
// 							<p>{step.description}</p>

// 							<div className={styles.deliverable}>
// 								<Check size={14} color="var(--teal)" strokeWidth={3} />
// 								<span>{step.deliverable}</span>
// 							</div>
// 						</div>
// 					))}
// 				</div>

// 				<div className={styles.workflowExample} aria-live="polite">
// 					<div className={styles.workflowHeading}>
// 						<div>
// 							<span className={styles.workflowLabel}>
// 								Sample workflow demonstration
// 							</span>
// 							<h3>How an appointment request might be handled</h3>
// 						</div>
// 					</div>
// 					{demoStep < 0 ? (
// 						<div className={styles.demoIntro}>
// 							<p>
// 								<strong>Fictional clinic:</strong> Maple Grove Family Clinic
// 							</p>
// 							<p>
// 								<strong>Fictional caller:</strong> Jamie, requesting a follow-up
// 								appointment
// 							</p>
// 							<p>
// 								No real patient details, audio, recordings or live systems are
// 								used.
// 							</p>
// 							<button
// 								type="button"
// 								className="btn"
// 								onClick={() => setDemoStep(0)}
// 							>
// 								Begin sample call{" "}
// 								<ArrowRight size={16} />
// 							</button>
// 						</div>
// 					) : (
// 						<div className={styles.demoCard}>
// 							<div className={styles.demoProgress}>
// 								<span>
// 									Step {demoStep + 1} of {demoSteps.length}
// 								</span>
// 								<div>
// 									<span
// 										style={{
// 											width: `${((demoStep + 1) / demoSteps.length) * 100}%`,
// 										}}
// 									/>
// 								</div>
// 							</div>
// 							<span className={styles.demoSpeaker}>
// 								{demoSteps[demoStep].speaker}
// 							</span>
// 							<h4>{demoSteps[demoStep].title}</h4>
// 							<p className={styles.demoText}>
// 								“{demoSteps[demoStep].text}”
// 							</p>
// 							<p className={styles.demoDetail}>
// 								{demoSteps[demoStep].detail}
// 							</p>
// 							<div className={styles.demoActions}>
// 								{demoStep > 0 && (
// 									<button
// 										type="button"
// 										className="btn secondary"
// 										onClick={() => setDemoStep(demoStep - 1)}
// 									>
// 										Previous
// 									</button>
// 								)}
// 								{demoStep < demoSteps.length - 1 ? (
// 									<button
// 										type="button"
// 										className="btn"
// 										onClick={() => setDemoStep(demoStep + 1)}
// 									>
// 										Continue{" "}
// 										<ArrowRight size={16} />
// 									</button>
// 								) : (
// 									<button
// 										type="button"
// 										className="btn"
// 										onClick={() => setDemoStep(-1)}
// 									>
// 										<RotateCcw size={16} /> Restart demo
// 									</button>
// 								)}
// 							</div>
// 						</div>
// 					)}
					
// 				</div>
// 			</div>
// 		</section>
// 	);
// }

"use client";

import React, { useState } from "react";
import styles from "./HowItWorks.module.css";
import { MessageSquareText, FileCheck, Rocket, Check, ArrowRight, RotateCcw } from "lucide-react";

const demoSteps = [
	{
		speaker: "Receptionist",
		title: "Incoming call",
		text: "Thank you for calling Maple Grove Family Clinic. This is Alex. How may I help you today?",
		detail: "The receptionist starts with a professional greeting and asks for the caller’s request.",
	},
	{
		speaker: "Fictional patient",
		title: "Appointment request",
		text: "Hi, I’d like to request a follow-up appointment next week.",
		detail: "No symptoms or medical details are requested. The interaction remains administrative.",
	},
	{
		speaker: "Receptionist",
		title: "Collect necessary details",
		text: "I can collect your name and preferred time. Your clinic instructions determine whether I can offer an appointment or send it for review.",
		detail: "Only the minimum details needed for the approved workflow are collected.",
	},
	{
		speaker: "Receptionist",
		title: "Route the request",
		text: "I’ll route this fictional request to the clinic’s scheduling team for review and next-day confirmation.",
		detail: "This example uses a fictional clinic-approved routing step. No real database or EHR is used.",
	},
];

export default function HowItWorks() {
	const [demoStep, setDemoStep] = useState(-1);

	const steps = [
		{
			num: "STEP 01",
			icon: <MessageSquareText size={20} />,
			title: "Tell us about your clinic",
			description:
				"In a 10-minute consultation, discuss call volume, coverage needs and the patient requests your team manages.",
			deliverable: "Free 10-minute practice consultation",
		},
		{
			num: "STEP 02",
			icon: <FileCheck size={20} />,
			title: "Agree on the workflow",
			description:
				"Work with your team to document approved scripts, scheduling procedures, escalation rules and coverage hours.",
			deliverable: "Clinic-approved workflow and coverage plan",
		},
		{
			num: "STEP 03",
			icon: <Rocket size={20} />,
			title: "Launch a proposed pilot",
			description:
				"A 14-day calibration review may follow if confirmed in the agreed service arrangement.",
			deliverable: "14-day pilot only if confirmed",
		},
	];

	return (
		<section className="section" id="how" aria-labelledby="how-title">
			<div className="container">
				<div className="section-head">
					<div className="kicker">Simple process</div>
					<h2 id="how-title">From discovery to an agreed pilot</h2>
					<p>
						Understand the process, approve the workflow and consider a focused
						trial if confirmed.
					</p>
				</div>

				<div className={styles.stepsGrid}>
					{steps.map((step, idx) => (
						<div key={idx} className={styles.stepCard}>
							<div className={styles.stepTop}>
								<span className={styles.stepNum}>{step.num}</span>
								<div className={styles.stepIcon}>{step.icon}</div>
							</div>

							<h3>{step.title}</h3>
							<p>{step.description}</p>

							<div className={styles.deliverable}>
								<Check size={14} color="var(--teal)" strokeWidth={3} />
								<span>{step.deliverable}</span>
							</div>
						</div>
					))}
				</div>

				<div className={styles.workflowExample} aria-live="polite">
					<div className={styles.workflowHeading}>
						<div>
							<span className={styles.workflowLabel}>
								Sample workflow demonstration
							</span>
							<h3>How an appointment request might be handled</h3>
						</div>
					</div>
					{demoStep < 0 ? (
						<div className={styles.demoIntro}>
							<p>
								<strong>Fictional clinic:</strong> Maple Grove Family Clinic
							</p>
							<p>
								<strong>Fictional caller:</strong> Jamie, requesting a follow-up
								appointment
							</p>
							<p>
								No real patient details, audio, recordings or live systems are
								used.
							</p>
							<button
								type="button"
								className="btn"
								onClick={() => setDemoStep(0)}
							>
								Begin sample call{" "}
								<ArrowRight size={16} />
							</button>
						</div>
					) : (
						<div className={styles.demoCard}>
							<div className={styles.demoProgress}>
								<span>
									Step {demoStep + 1} of {demoSteps.length}
								</span>
								<div>
									<span
										style={{
											width: `${((demoStep + 1) / demoSteps.length) * 100}%`,
										}}
									/>
								</div>
							</div>
							<span className={styles.demoSpeaker}>
								{demoSteps[demoStep].speaker}
							</span>
							<h4>{demoSteps[demoStep].title}</h4>
							<p className={styles.demoText}>
								“{demoSteps[demoStep].text}”
							</p>
							<p className={styles.demoDetail}>
								{demoSteps[demoStep].detail}
							</p>
							<div className={styles.demoActions}>
								{demoStep > 0 && (
									<button
										type="button"
										className="btn secondary"
										onClick={() => setDemoStep(demoStep - 1)}
									>
										Previous
									</button>
								)}
								{demoStep < demoSteps.length - 1 ? (
									<button
										type="button"
										className="btn"
										onClick={() => setDemoStep(demoStep + 1)}
									>
										Continue{" "}
										<ArrowRight size={16} />
									</button>
								) : (
									<button
										type="button"
										className="btn"
										onClick={() => setDemoStep(-1)}
									>
										<RotateCcw size={16} /> Restart demo
									</button>
								)}
							</div>
						</div>
					)}
					<p className={styles.workflowNote}>
						This is a fictional, non-live workflow example. Approved scripts,
						escalation paths and availability are agreed with the clinic. No
						approved audio recording is available.
					</p>
				</div>
			</div>
		</section>
	);
}