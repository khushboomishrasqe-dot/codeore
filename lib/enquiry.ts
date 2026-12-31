import { z } from 'zod';

const shortText = z.string().trim().min(2).max(120);
const optionalText = z.string().trim().max(1200);
const selections = z.array(z.string().trim().min(1).max(90)).max(20);
const common = {
  name: shortText,
  email: z.string().trim().max(254).pipe(z.email()),
  consent: z.literal(true),
  companyWebsite: z.string().max(200).optional(),
};
export const enquirySchema = z.discriminatedUnion('type', [
  z.object({ ...common, type: z.literal('demo'), business: shortText, website: z.string().trim().max(200), message: optionalText }),
  z.object({ ...common, type: z.literal('contact'), message: z.string().trim().min(10).max(1200) }),
  z.object({ ...common, type: z.literal('planner'), goal: shortText, business: shortText, message: optionalText,
    services: selections.min(1), style: shortText, features: selections, budget: shortText, timeline: shortText,
  })
]);

export type Enquiry = z.infer<typeof enquirySchema>;

export const goalOptions = ['New website', 'Redesign', 'Mobile app', 'Custom software', 'Testing', 'Something else'];
export const styleOptions = ['Editorial', 'Minimal', 'Cinematic', 'Product-led', 'Match existing brand', 'Help me decide'];
export const budgetOptions = ['Under ₹50,000', '₹50,000–₹1.5 lakh', '₹1.5–₹5 lakh', '₹5 lakh+', 'Help me scope it'];
export const timelineOptions = ['Within a month', '1–3 months', '3–6 months', 'Flexible'];
export const featureOptions = ['Editable content', 'Customer accounts', 'Online payments', 'Multilingual', 'Accessibility review', 'Integrations'];

