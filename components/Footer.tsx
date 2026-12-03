import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { LEGAL_PATHS } from "@/lib/legal";
import {
  PhoneIcon,
  MapPinIcon,
} from "./icons";
import CurrentYear from "./CurrentYear";
import SocialLinks from "./SocialLinks";

// Link priority is deliberate: the substantial service pages under /treatment
// come first, and the broader root-level landing pages sit last. They overlap
// only ~24-27% by word count, so both stay live — but the service pages are
// the ones that should carry the internal link equity.
const columns = [
  {
    title: "Programs",
    links: [
      { label: "Medical Detox", href: "/treatment/detoxification" },
      { label: "Alcohol Detox", href: "/treatment/detoxification/alcohol" },
      { label: "Residential Inpatient", href: "/treatment/residential-inpatient" },
      { label: "Dual Diagnosis", href: "/treatment/dual-diagnosis" },
      { label: "Addiction Therapies", href: "/treatment/addiction-therapies" },
      { label: "Aftercare & Alumni", href: "/treatment/aftercare" },
      { label: "Drug Addiction Treatment", href: "/drug-addiction-treatment" },
      { label: "Alcohol Treatment Programs", href: "/alcohol-detox-and-treatment-programs" },
    ],
  },
  {
    title: "Who We Treat",
    links: [
      { label: "Women", href: "/who-we-treat/women" },
      { label: "Men", href: "/who-we-treat/men" },
      { label: "Professionals", href: "/who-we-treat/professionals" },
      { label: "Young Adults", href: "/who-we-treat/young-adults" },
      { label: "College Students", href: "/who-we-treat/college-students" },
      { label: "Veterans", href: "/who-we-treat/veterans" },
      { label: "First Responders", href: "/who-we-treat/first-responders" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Tour the Facility", href: "/tour" },
      { label: "Admissions", href: "/admissions" },
      { label: "Verify Insurance", href: "/insurance" },
      // Primary luxury page — must match the header nav (lib/site.ts).
      { label: "The Luxury Experience", href: "/luxury-rehab" },
      { label: "Luxury Amenities", href: "/luxury-addiction-treatment" },
      { label: "Recovery Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70">
      {/* Top CTA strip */}
      <div className="border-b border-white/10">
        <div className="container-x flex flex-col items-center gap-6 py-12 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <p className="eyebrow text-gold-300">Reset with Recovery</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-white sm:text-4xl">
              Your journey to recovery begins today.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-gold" suppressHydrationWarning>
              <PhoneIcon className="h-4 w-4" />
              Call {site.phone}
            </a>
            <Link href="/contact" className="btn-outline">
              Request a Callback
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-x grid gap-12 py-14 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Laguna View Detox home">
            <Image
              src="/logos/logo-white.png"
              alt="Laguna View Detox"
              width={120}
              height={114}
              className="h-16 w-auto"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            At Laguna View Detox our mission is to provide quality, evidence-based treatment that
            leads to long-term recovery for every client who walks through our doors.
          </p>

          <div className="mt-6 space-y-3 text-sm">
            <a href={site.phoneHref} className="flex items-center gap-3 transition-colors hover:text-white" suppressHydrationWarning>
              <PhoneIcon className="h-4 w-4 text-gold-300" />
              {site.phone}
            </a>
            <p className="flex items-start gap-3">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              {site.address.full}
            </p>
          </div>

          <div className="mt-6">
            <SocialLinks tone="dark" />
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold uppercase tracking-eyebrow text-gold-300">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Accreditation */}
        <div className="lg:col-span-3">
          <p className="text-sm font-semibold uppercase tracking-eyebrow text-gold-300">
            Licensed & Accredited
          </p>
          {/* Logos sit directly on the footer, no tiles. The DHCS mark is the
              reversed (white-text) variant: the standard one is navy text,
              which disappears on navy-950. */}
          <div className="mt-4 flex items-center gap-5">
            <Image
              src="/logos/joint-commission.png"
              alt="Joint Commission Accredited"
              width={64}
              height={64}
              className="h-16 w-16 shrink-0 object-contain"
            />
            <Image
              src="/logos/dhcs-reverse.png"
              alt="California DHCS Licensed"
              width={110}
              height={54}
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="mt-4 text-xs leading-relaxed text-white/50">
            Accredited by The Joint Commission.{" "}
            Licensed by the California Department of Health Care Services · {site.license} · Expires{" "}
            {site.licenseExpires} ·{" "}
            <a href={site.licenseVerifyUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-white">
              Verify on DHCS website
            </a>
          </p>
        </div>
      </div>

      {/* Correspondence disclaimer — the full text lives in the Terms of Service */}
      <div className="border-t border-white/10">
        <div className="container-x py-4 text-xs leading-relaxed text-white/50">
          <Link
            href={`${LEGAL_PATHS.terms}#electronic-communications-disclaimer`}
            className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-white"
          >
            Electronic Communications &amp; Formal Correspondence Disclaimer
          </Link>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            © <CurrentYear /> Laguna View Detox. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href={LEGAL_PATHS.privacy} className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href={LEGAL_PATHS.npp} className="transition-colors hover:text-white">
              Notice of Privacy Practices
            </Link>
            <Link href={LEGAL_PATHS.sms} className="transition-colors hover:text-white">
              SMS Terms
            </Link>
            <Link href="/editorial-policy" className="transition-colors hover:text-white">
              Editorial Policy
            </Link>
            <Link href={LEGAL_PATHS.terms} className="transition-colors hover:text-white">
              Terms of Service
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
