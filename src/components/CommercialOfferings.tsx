const button = 'inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300';
const primary = button + ' bg-sky-300 text-slate-950 hover:bg-sky-200';
const secondary = button + ' border border-sky-400/40 text-sky-200 hover:bg-sky-400/10';
const card = 'flex h-full flex-col gap-3 rounded-xl border border-slate-700 bg-slate-950/80 p-5';
const asset = (path: string) => import.meta.env.BASE_URL + 'assets/' + path;

export function CommercialOfferings() {
  return (
    <section id="working-together" aria-labelledby="commercial-title" className="scroll-mt-24 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-8">
      <header className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">Speaking · Publishing · Media</p>
        <h2 id="commercial-title" className="text-3xl font-bold text-slate-100">Turn an idea into work you can test</h2>
        <p className="leading-relaxed text-slate-300">Saleemah Baldwin is an entrepreneur, inventor, and President &amp; CEO of XNORB Technology Inc. Her talks and workshops show what you can delegate to AI, what you must verify, and what to do next.</p>
      </header>
      <div className="flex flex-wrap gap-3" aria-label="Popular actions">
        <a className={primary} href="#inquiry-bookings">Book Me to Speak</a>
        <a className={secondary} href="#featured-book">Explore the book</a>
        <a className={secondary} href="#inquiry-media">Media &amp; Interview Inquiries</a>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article aria-labelledby="signature-keynote" className={card}>
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Signature keynote</p>
          <h3 id="signature-keynote" className="text-xl font-bold">Build Before You’re Funded</h3>
          <p className="text-sm leading-relaxed text-slate-300">A conversation about empty-leg flights became the Deadhead prototype. Using that example, Saleemah shows audiences how to define a real problem, give AI a clear assignment, and test the result before asking anyone to fund it.</p>
          <p className="text-sm leading-relaxed text-slate-300">For founders, colleges, professional associations and workforce programs. Ask about dates, format and audience fit. An inquiry does not reserve a date.</p>
          <a className={secondary + ' self-start'} href={asset('saleemah-baldwin-speaker-one-sheet.pdf')} download>Download speaker one-sheet (PDF)</a>
        </article>
        <article className={card}>
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Professional development</p>
          <h3 className="text-xl font-bold">Practical AI workshops</h3>
          <p className="text-sm leading-relaxed text-slate-300">Participants turn a vague request into a clear assignment, check the result against evidence, and decide what needs a human reviewer. Workshops can use fictional work examples or printed exercises instead of participant data.</p>
          <a className={secondary + ' mt-auto self-start'} href="#inquiry-bookings">Ask about a workshop</a>
        </article>
        <article id="featured-book" className={card + ' scroll-mt-24'}>
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Featured book</p>
          <h3 className="text-xl font-bold">Make Your Prompts Pay Off</h3>
          <p className="text-sm text-slate-300">How to Use AI to Save Time, Create Products, and Sell Services</p>
          <p className="text-sm leading-relaxed text-slate-300">Fifteen chapters, practical examples, and a 30-day workbook help readers test ideas and verify what they build.</p>
          <a className={primary + ' self-start'} href="https://make-your-prompts-pay-off.pages.dev/">Official book page</a>
          <p className="text-sm font-medium text-sky-200">The Kindle edition is now live. The paperback is still publishing.</p>
          <a className={secondary + ' self-start'} href={import.meta.env.BASE_URL + 'make-your-prompts-pay-off-press-release.html'}>Read the Kindle launch press release</a>
          <a className={secondary + ' self-start'} href="#inquiry-press">Ask about bulk copies or educational licensing</a>
        </article>
        <article className={card}>
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Sponsor a program</p>
          <h3 className="text-xl font-bold">Corporate sponsorship</h3>
          <p className="text-sm leading-relaxed text-slate-300">Ask about sponsoring practical AI education for entrepreneurs, educators, or adult workforce learners. Tell us who the program serves, what they should learn, and your proposed timing.</p>
          <a className={secondary + ' mt-auto self-start'} href="#inquiry-press">Discuss sponsorship</a>
        </article>
      </div>
      <aside className="rounded-xl border border-dashed border-slate-700 p-4">
        <h3 className="font-semibold">Speaker introduction</h3>
        <p className="mt-1 text-sm text-slate-300">No public speaker video is posted yet. The speaker one-sheet is available above.</p>
      </aside>
    </section>
  );
}
