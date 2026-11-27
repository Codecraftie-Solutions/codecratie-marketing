export const stages = ["Just an idea", "Planning", "Prototype", "Existing product", "Existing system needing improvement"] as const;
import { serviceGroups } from "@/lib/data/content";

/** The same services as the homepage, grouped the same way, plus "Not sure". */
export const serviceOptions = serviceGroups.map((g) => ({ label: g.title, options: g.items.map((s) => s.title) }));
export const services: readonly string[] = [...serviceOptions.flatMap((g) => g.options), "Not sure"];
export const timelines = ["ASAP", "1–3 months", "3–6 months", "Flexible"] as const;
export const budgets = ["Under ₦500k", "₦500k–₦2m", "₦2m–₦5m", "₦5m+", "Not sure"] as const;
export const formDefaults = { stage: stages[0], service: "Not sure", timeline: "Flexible", budget: "Not sure" };
