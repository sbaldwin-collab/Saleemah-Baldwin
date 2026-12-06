export type InquiryRoute = 'bookings' | 'press' | 'media';

export const inquiryRoutes = {
  bookings: {
    heading: 'Speaking and workshop availability',
    email: 'bookings@xnorbtechnology.com',
    subject: 'Speaking or workshop inquiry for Saleemah Baldwin',
    details: 'Include your organization, audience, date or date range, and format. A message does not hold a date.',
  },
  press: {
    heading: 'Book, licensing, or sponsorship',
    email: 'press@xnorbtechnology.com',
    subject: 'Institutional book, licensing, or sponsorship inquiry',
    details: 'Include the intended audience, quantity or scope, timing, and procurement needs. This is not an order or payment form.',
  },
  media: {
    heading: 'Media and interview requests',
    email: 'media@xnorbtechnology.com',
    subject: 'Media or interview inquiry for Saleemah Baldwin',
    details: 'Include the outlet, topic, deadline, and your name. Do not include confidential documents or personal records.',
  },
} as const satisfies Record<InquiryRoute, {heading:string;email:string;subject:string;details:string}>;

// Only set a hosted URL after the external form submission and matching Zoho
// receipt (correct recipient and intact reply details) have both been verified.
const verifiedFormUrls: Partial<Record<InquiryRoute, string>> = {
  bookings: 'https://forms.zohopublic.com/sbaldwinxnorbte1/form/SimpleContactUs/formperma/OmTCq53XSTR5yLXOTkFwmat37KgJ0SjxnYd3EqnyFZI',
  press: 'https://forms.zohopublic.com/sbaldwinxnorbte1/form/SimpleContactUs1/formperma/UNDLkvDXwPdZLRSz3W4pQugX77FFAwOJj0GJUxIMjNk',
  media: 'https://forms.zohopublic.com/sbaldwinxnorbte1/form/SimpleContactUs2/formperma/GV5UPgQCKOrlE-KJGz6WudEV_IBRrEInjjf7TdqYY8w',
};

export function hostedUrl(route: InquiryRoute) {
  const input = verifiedFormUrls[route];
  if (!input) return undefined;
  const parsed = new URL(input);
  if (parsed.origin !== 'https://forms.zohopublic.com' || !parsed.pathname.includes('/formperma/')) throw new Error('Unapproved inquiry form URL.');
  return parsed.href;
}
export const emailHref = (route: InquiryRoute, subject: string = inquiryRoutes[route].subject) =>
  'mailto:' + inquiryRoutes[route].email + '?subject=' + encodeURIComponent(subject);
