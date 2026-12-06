export type CoverageCategory = "5-days" | "7-days";

export type PricingPlan = {
  id: string;
  name: string;
  category: CoverageCategory;
  monthlyPrice: number | null;
  priceApprovalStatus: "proposed" | "approved";
  popular: boolean;
  dailyCoverageHours: number;
  weeklyCoverageHours: number;
  features: string[];
};

export const billingConfig = { billingLabel: "Monthly billing · USD" };

function plan(
  id: string, name: string, category: CoverageCategory, monthlyPrice: number,
  daily: number, features: string[], popular = false,
): PricingPlan {
  const days = category === "5-days" ? 5 : 7;
  return {
    id, name, category, monthlyPrice, popular, features,
    priceApprovalStatus: "proposed",
    dailyCoverageHours: daily,
    weeklyCoverageHours: daily * days,
  };
}

export const pricingPlans: PricingPlan[] = [
  plan("basic-5-days", "Basic", "5-days", 599, 4, [
    "Live receptionist", "Appointment booking", "Call answering and message taking",
    "Patient information collection", "Overflow support",
  ]),
  plan("standard-5-days", "Standard", "5-days", 999, 6, [
    "All Basic services", "Appointment rescheduling and cancellations", "Patient follow-ups",
    "Appointment confirmations", "New patient call handling",
  ], true),
  plan("full-day-5-days", "Full-Day", "5-days", 1599, 8, [
    "All Standard services", "Dedicated scheduled coverage", "Priority handling",
    "More comprehensive call management", "Weekly reporting",
  ]),
  plan("essential-7-days", "Essential", "7-days", 899, 4, [
    "Live call answering", "Appointment scheduling", "Patient message taking",
    "Basic patient information collection", "Weekend coverage",
  ]),
  plan("professional-7-days", "Professional", "7-days", 1299, 6, [
    "Everything in Essential", "Appointment confirmations", "Rescheduling and cancellations",
    "Patient follow-up calls", "New patient call handling", "Priority call management",
  ], true),
  plan("premium-7-days", "Premium", "7-days", 1799, 8, [
    "Everything in Professional", "Extended patient support", "Customized call handling",
    "Waitlist management", "Weekly performance reports", "Dedicated account management",
  ]),
];

export const additionalCoverage = {
  proposedRatePerHour: { "5-days": 20, "7-days": 18 } satisfies Record<CoverageCategory, number>,
  approvalStatus: "Pending confirmation",
};
