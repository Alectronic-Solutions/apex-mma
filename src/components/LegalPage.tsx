import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';

export type LegalSection = { title: string; content: string[]; list?: string[]; footer?: string };

// One job: print a policy so somebody can find their question in the left
// column and read the answer in the right one.
export default function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <Navigation onHome={false} />
      <main id="main" className="min-h-screen bg-background text-foreground pt-16">
        <div className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8 md:pt-28">
          <h1
            className="font-display font-black uppercase leading-[0.9] text-white"
            style={{ fontSize: 'clamp(3rem, 9vw, 7rem)' }}
          >
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground">{intro}</p>

          <div className="mt-16">
            {sections.map((s) => (
              <section key={s.title} className="grid gap-x-12 gap-y-4 border-t border-border-strong py-8 md:grid-cols-[1fr_2fr]">
                <h2 className="font-display text-2xl font-black uppercase leading-none text-white">{s.title}</h2>
                <div className="max-w-2xl space-y-3 leading-relaxed text-muted">
                  {s.content.map((para) => <p key={para}>{para}</p>)}
                  {s.list && (
                    <ul className="list-disc space-y-2 pl-5">
                      {s.list.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                  {s.footer && <p>{s.footer}</p>}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
