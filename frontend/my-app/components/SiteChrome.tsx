/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

// Header and footer shared with the BAEN Connect Gateway (ArcGIS Hub site),
// so moving between the two sites feels like one place.

export const GATEWAY_URL =
  "https://dev-pdi.agnet.tamu.edu/portal/apps/sites/#/baen-connect-tamu-1";

const LOGO_BASE = "https://busercapstone.blob.core.windows.net/cotton-crew";

export function SiteHeader() {
  return (
    <header className="relative z-40 shadow-[0_6px_18px_rgba(0,0,0,0.12)] md:sticky md:top-0">
      {/* Thin maroon utility bar */}
      <div className="bg-maroon-700 text-white">
        <div className="max-w-6xl mx-auto px-4 h-9 flex items-center justify-between text-sm">
          <a
            href={GATEWAY_URL}
            className="inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline"
          >
            <span aria-hidden>←</span> BAEN Connect Gateway
          </a>
          <a
            href="https://baen.tamu.edu/"
            className="hidden sm:inline underline-offset-4 hover:underline"
          >
            baen.tamu.edu
          </a>
        </div>
      </div>

      {/* White logo bar */}
      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-4 h-[64px] sm:h-[70px] flex items-center justify-between gap-3">
          <a href="https://baen.tamu.edu/" className="shrink">
            <img
              src={`${LOGO_BASE}/BAEN%20Connect%20Tool/Images/BAENlogo.png`}
              alt="Texas A&M Biological & Agricultural Engineering"
              className="h-9 sm:h-10 w-auto max-w-full"
            />
          </a>
          <a href={GATEWAY_URL} className="shrink-0">
            <img
              src={`${LOGO_BASE}/Logos/Cotton%20Crew%20Logo%20-%20JPG%20Version.jpg`}
              alt="Texas A&M Cotton Crew"
              className="h-9 sm:h-[50px] w-auto"
            />
          </a>
          <img
            src={`${LOGO_BASE}/Logos/AgriLife%20PDI%20Logo.png`}
            alt="Texas A&M AgriLife PDI"
            className="shrink-0 h-9 sm:h-10 w-auto"
          />
        </div>
      </div>

      {/* Maroon title band (like the Gateway's MENU band) */}
      <div className="bg-maroon-700 text-white">
        <div className="max-w-6xl mx-auto px-4 h-[46px] sm:h-[52px] flex items-center justify-center">
          <Link
            href="/"
            className="font-display uppercase text-lg sm:text-xl font-medium tracking-[0.25em] sm:tracking-[0.3em]"
          >
            BAEN Community
          </Link>
        </div>
      </div>
    </header>
  );
}

const MORE_INFO = [
  ["About", "https://baen.tamu.edu/about-us/"],
  ["Degrees and Programs", "https://baen.tamu.edu/degrees-and-programs/"],
  ["AgriLife Intranet", "https://agrilifeas.tamu.edu/intranet/"],
  ["Employment Opportunities", "https://baen.tamu.edu/employment-opportunities/"],
  ["Contact Us", "https://baen.tamu.edu/contact-us/"],
];

const LEGAL = [
  ["Texas.gov", "https://www.texas.gov/"],
  ["Office of the Governor – HSGD", "https://gov.texas.gov/organization/hsgd"],
  ["Texas Veterans Portal", "https://veterans.portal.texas.gov/"],
  ["Ethics & Compliance", "https://secure.ethicspoint.com/domain/media/en/gui/19681/index.html"],
  ["Linking & Privacy Policy", "https://dir.texas.gov/resource-library-item/state-website-linking-and-privacy-policy?id=21"],
  ["Accessibility", "https://www.tamus.edu/marcomm/reports/accessibility/"],
  ["Campus Carry Rules", "https://www.tamus.edu/system/campus-carry-rules/"],
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-maroon-700 text-white">
      <div className="max-w-6xl mx-auto px-6 pt-8 sm:pt-10 pb-6">
        <div className="grid gap-8 md:grid-cols-3 items-start">
          <a href={GATEWAY_URL} className="justify-self-center md:justify-self-start">
            <img
              src={`${LOGO_BASE}/Logos/Cotton%20Crew%20Logo%20-%20All%20White.png`}
              alt="Texas A&M Cotton Crew"
              className="w-[150px] sm:w-[200px] h-auto"
            />
          </a>

          <div className="text-center">
            <h3 className="font-bold text-lg mb-2">Contact</h3>
            <p className="text-white/90">2117 TAMU</p>
            <p className="text-white/90">College Station, TX 77843-2117</p>
            <div className="mt-3 flex justify-center gap-2">
              <a
                href="tel:979-314-8220"
                className="rounded-full border border-white/70 px-4 py-1.5 text-sm font-semibold hover:bg-white/10"
              >
                (979) 314-8220
              </a>
              <a
                href="mailto:BAENinfo@ag.tamu.edu"
                className="rounded-full border border-white/70 px-4 py-1.5 text-sm font-semibold hover:bg-white/10"
              >
                Email Us
              </a>
            </div>
          </div>

          <div className="text-center md:text-left md:justify-self-end">
            <h3 className="font-bold text-lg mb-2">More Information</h3>
            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 md:block md:space-y-1 md:list-disc md:pl-5">
              {MORE_INFO.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-white/90 hover:underline underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-5 grid gap-5 md:grid-cols-[1fr_auto_auto] items-center text-sm">
          <ul className="flex flex-wrap gap-x-3 gap-y-1 justify-center md:justify-start">
            {LEGAL.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="text-white/90 hover:underline underline-offset-4">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-center text-white/85">
            ©{new Date().getFullYear()}{" "}Texas A&amp;M AgriLife. All rights reserved.
          </p>
          <a href="https://www.tamus.edu/" className="justify-self-center">
            <img
              src={`${LOGO_BASE}/Logos/tamus-primary-logo-white.webp`}
              alt="The Texas A&M University System"
              className="h-12 w-auto"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
