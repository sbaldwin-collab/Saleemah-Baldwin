import { Mail } from 'lucide-react';
import { emailHref, hostedUrl, inquiryRoutes, type InquiryRoute } from '../data/inquiryRoutes';

const order: InquiryRoute[] = ['bookings', 'press', 'media'];

export function ContactFormSection(_: { onShowToast?: (msg: string) => void } = {}) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-8">
      <div className="flex items-center gap-3">
        <Mail aria-hidden="true" className="h-5 w-5 text-sky-300" />
        <h2 id="contact-title" className="text-2xl font-bold">Media &amp; Speaking Inquiries</h2>
      </div>
      <p className="text-sm leading-relaxed text-slate-300">Choose the inbox for your request. The fallback email link opens a draft in your mail app; send it there to deliver your message.</p>
      <div className="grid gap-4 md:grid-cols-3">
        {order.map(route => {
          const item = inquiryRoutes[route];
          const url = hostedUrl(route);
          return (
            <article key={route} id={`inquiry-${route}`} className="flex min-w-0 scroll-mt-24 flex-col gap-3 rounded-xl border border-slate-700 bg-slate-950/80 p-5">
              <h3 className="font-bold">{item.heading}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{item.details}</p>
              <div className="mt-auto space-y-3">
                {url && <a className="inline-flex min-h-11 items-center rounded-lg bg-sky-300 px-3 text-sm font-semibold text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200" href={url}>Open inquiry form</a>}
                <a className="block break-all text-sm text-sky-200 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200" href={emailHref(route)}>{item.email}</a>
              </div>
            </article>
          );
        })}
      </div>
      <p className="text-xs leading-relaxed text-slate-300">We use the contact details you choose to share to respond to your inquiry. Please do not send payment information or sensitive personal data.</p>
    </section>
  );
}
