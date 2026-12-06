import { Download } from 'lucide-react';
import { downloadExecutiveBioDocument, downloadXnorbLogoSvg } from '../utils/downloadHelpers';

interface MediaAssetsSectionProps {
  onShowToast: (message: string) => void;
}

const downloadClass =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-600 px-3.5 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300';

const headshotBase = `${import.meta.env.BASE_URL}assets/headshots/`;
const photos = [
  { file: 'saleemah-baldwin-executive-headshot-navy.png', extension: 'png' },
  { file: 'saleemah-baldwin-executive-headshot-02.jpg', extension: 'jpg' },
];

export function MediaAssetsSection({ onShowToast }: MediaAssetsSectionProps) {

  return (
    <section
      id="assets"
      aria-labelledby="media-assets-title"
      className="space-y-8 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg shadow-slate-950/50 sm:p-8 lg:p-10"
    >
      <header className="border-b border-slate-800 pb-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-300">Press resources</p>
        <h2 id="media-assets-title" className="text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
          Media Assets &amp; Brand Resources
        </h2>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {photos.map((photo, index) => (
          <figure key={photo.file} className="min-w-0 overflow-hidden rounded-xl border border-slate-700 bg-slate-950/75">
            <div className="relative aspect-[4/5] w-full bg-slate-950">
              <img
                src={headshotBase + photo.file}
                alt={`Saleemah Baldwin, executive headshot ${index + 1}`}
                className="absolute inset-0 block h-full w-full object-contain object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 px-4 py-4 sm:px-5">
              <h3 className="text-base font-semibold text-slate-100">Executive Headshot</h3>
              <a
                href={headshotBase + photo.file}
                download={`Saleemah-Baldwin-Executive-Headshot-${String(index + 1).padStart(2, '0')}.${photo.extension}`}
                aria-label={`Download High-Resolution Headshot ${index + 1} of Saleemah Baldwin`}
                className={downloadClass}
              >
                <Download aria-hidden="true" className="h-4 w-4 text-sky-300" />
                Download High-Resolution Headshot
              </a>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="space-y-3 border-t border-slate-800 pt-6">
        <h3 className="text-base font-semibold text-slate-100">Additional press resources</h3>
        <div className="flex flex-wrap gap-3">
          <button type="button" className={downloadClass} onClick={() => {
            downloadXnorbLogoSvg('dark');
            onShowToast('Downloading the XNORB brand vector.');
          }}>
            <Download aria-hidden="true" className="h-4 w-4 text-sky-300" />
            Download Brand Vector Kit
          </button>
          <button type="button" className={downloadClass} onClick={() => {
            downloadExecutiveBioDocument();
            onShowToast('Downloading the executive bio.');
          }}>
            <Download aria-hidden="true" className="h-4 w-4 text-sky-300" />
            Download Executive Bio One-Sheet
          </button>
        </div>
      </div>
    </section>
  );
}
