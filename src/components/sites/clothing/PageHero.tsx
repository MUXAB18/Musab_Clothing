import FitText from "@/components/FitText";
import { Rail, type hungFor } from "./parts";

/** Navy top of an inner clothing page, with a rail of garments where one fits. */
export default function ClothingPageHero({ title, lede, rail, showroom, children }: { title: string; lede?: string; rail?: ReturnType<typeof hungFor>; /** One full-width rail under the heading, for a page that shows a whole range. */ showroom?: boolean; children?: React.ReactNode }) {
  // A range page: the name set wall to wall, the garments standing in front of it.
  if (showroom && rail?.length) return (
    <section className="cs-hero dark cs-show">
      <div className="wrap">
        <h1><FitText>{title}</FitText></h1>
        <Rail items={rail} named />
        <div className="cs-hero-text">
          {lede && <p className="cs-lede">{lede}</p>}
          {children}
        </div>
      </div>
    </section>
  );
  return (
    <section className={`cs-hero dark ${rail?.length ? "has-rail" : ""}`}>
      <div className="wrap cs-hero-in">
        <div className="cs-hero-text">
          <h1><span>{title}</span></h1>
          <svg className="cs-thread" viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16C90 2 180 30 270 16S450 2 600 14" /></svg>
          {lede && <p className="cs-lede">{lede}</p>}
          {children}
        </div>
        {!!rail?.length && <Rail items={rail} named />}
      </div>
    </section>
  );
}
