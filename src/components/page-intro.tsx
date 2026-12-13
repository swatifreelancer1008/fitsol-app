import Eyebrow from "@/components/eyebrow";
import SiteWidth from "@/components/site-width";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
};

export default function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: PageIntroProps) {
  return (
    <>
      <section className="min-h-[440px] bg-[radial-gradient(ellipse_at_88%_12%,rgba(215,237,133,0.36),transparent_29%)] bg-[#eef2e9] py-[100px] pb-[112px] max-[680px]:min-h-[390px] max-[680px]:py-[76px] max-[680px]:pb-[84px]">
        <SiteWidth>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-[800px] font-display text-[clamp(3.25rem,6vw,5.2rem)] font-normal leading-[1.08] text-balance text-green-dark max-[680px]:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-6 max-w-[620px] text-[1.05rem] leading-[1.75] text-muted">
            {description}
          </p>
        </SiteWidth>
      </section>
      <section className="min-h-[280px] py-[72px] pb-[100px] max-[680px]:min-h-[240px] max-[680px]:py-14 max-[680px]:pb-[72px]">
        <SiteWidth>
          {children ?? (
            <p className="max-w-[720px] text-base leading-[1.8] text-muted">
              This page is ready for your FitSol content, photography and
              details.
            </p>
          )}
        </SiteWidth>
      </section>
    </>
  );
}