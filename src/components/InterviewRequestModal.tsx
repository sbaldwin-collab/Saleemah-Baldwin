import { useEffect, useRef } from 'react';
import { emailHref, hostedUrl, inquiryRoutes } from '../data/inquiryRoutes';

export function InterviewRequestModal({ isOpen, onClose, initialTopic = '' }: {
  isOpen: boolean;
  onClose(): void;
  initialTopic?: string;
  onShowToast?: (message: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (isOpen && element && !element.open) element.showModal();
    if (!isOpen && element?.open) element.close();
  }, [isOpen]);
  const route = initialTopic ? 'bookings' : 'media';
  const subject = initialTopic ? 'Speaking inquiry: ' + initialTopic : inquiryRoutes[route].subject;
  const url = hostedUrl(route);
  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="request-title" className="m-auto w-[min(92vw,30rem)] rounded-xl border border-slate-700 bg-slate-900 p-6 text-slate-100 backdrop:bg-black/70">
      <div className="space-y-4">
        <h2 id="request-title" className="text-xl font-bold">{initialTopic ? 'Speaking inquiry' : 'Media & Interview Inquiries'}</h2>
        {initialTopic && <p className="font-medium text-sky-200">{initialTopic}</p>}
        <p className="text-sm text-slate-300">{inquiryRoutes[route].details}</p>
        {url && <a className="inline-flex min-h-11 items-center rounded-lg bg-sky-300 px-4 font-semibold text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4" href={url}>Open inquiry form</a>}
        <p><a href={emailHref(route, subject)} className="break-all text-sm text-sky-200 underline focus-visible:outline-2 focus-visible:outline-offset-4">{inquiryRoutes[route].email}</a></p>
        <p className="text-xs text-slate-300">The email link opens a draft; it does not send a message.</p>
        <button type="button" onClick={onClose} className="min-h-11 rounded-lg border border-slate-600 px-4 focus-visible:outline-2 focus-visible:outline-offset-4">Close</button>
      </div>
    </dialog>
  );
}
