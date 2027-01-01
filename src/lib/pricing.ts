// Published prices (team decision, 23 Dec 2026). The terms of service say prices exclude statutory taxes, so GST is
// added on top. Change the figures here and every page, FAQ, Vita answer and schema offer follows.
export const PRICES = {
  hms: { product: "1HMS", amount: 12000, label: "₹12,000", per: "a year", note: "Hospitals and nursing homes of up to 100 beds. Larger hospitals get an enterprise quote." },
  rad: { product: "1Rad", amount: 25000, label: "₹25,000", per: "a year", note: "For a diagnostic or imaging centre." },
} as const;

export const PRICE_INCLUDES = ["On-site setup and data move", "Training for every role, in English or Hindi", "A named support contact after go-live", "Export of all your data whenever you ask, including if you leave"];

export const PRICING_ANSWER = `1HMS costs up to ${PRICES.hms.label} ${PRICES.hms.per}, plus GST, for hospitals and nursing homes of up to 100 beds. 1Rad costs ${PRICES.rad.label} ${PRICES.rad.per} for each diagnostic centre, plus GST. Setup, data move and on-site training in English or Hindi are included. Hospitals above 100 beds get an enterprise quote, and doctors pay nothing to appear on Doctor Dekho.`;

export const EXPORT_ANSWER = "Yes. Your hospital owns its records and can export all of its data whenever it asks, including if it stops using NexEagle.";
