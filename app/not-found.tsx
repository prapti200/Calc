import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  description:
    'The requested calculator or page could not be found. Browse all 45+ free online calculators across Finance, Health & Fitness, Math Solvers, Daily Utilities, and Scientific.',
  robots: {
    index: false,
    follow: true,
  },
};

const CATEGORY_LINKS = [
  {
    title: 'Finance',
    href: '/financial',
    kicker: 'Category',
    desc: 'Loan EMI, Salary, Inflation, SIP & ROI calculators.',
  },
  {
    title: 'Health & Fitness',
    href: '/fitness',
    kicker: 'Category',
    desc: 'Body Fat, Protein, BSA, Ovulation & Pregnancy trackers.',
  },
  {
    title: 'Math Solvers',
    href: '/math',
    kicker: 'Category',
    desc: 'LCM, GCF, Percentage, Statistics, Roots & Geometry.',
  },
  {
    title: 'Daily Utilities',
    href: '/other',
    kicker: 'Category',
    desc: 'GPA, Grade, Fuel Cost, Mileage, Stair & Density tools.',
  },
  {
    title: 'Scientific',
    href: '/scientific',
    kicker: 'Interactive',
    desc: 'Full scientific & standard calculator keypad with DEG/RAD.',
  },
];

const POPULAR_TOOLS = [
  {
    title: 'Loan & EMI Calculator',
    href: '/financial/loan-calculator',
    kicker: 'Finance',
    desc: 'Calculate monthly loan payments, total interest, and amortization.',
  },
  {
    title: 'Bike EMI Calculator',
    href: '/financial/bike-emi-calculator',
    kicker: 'Finance',
    desc: 'Estimate two-wheeler monthly EMIs, down payment impact, and interest.',
  },
  {
    title: 'Salary Calculator',
    href: '/financial/salary-calculator',
    kicker: 'Finance',
    desc: 'Convert annual CTC to in-hand monthly pay, hourly & weekly rates.',
  },
  {
    title: 'Inflation Calculator',
    href: '/financial/inflation-calculator',
    kicker: 'Finance',
    desc: 'Measure future value of money and purchasing power over time.',
  },
  {
    title: 'Body Fat Calculator',
    href: '/fitness/body-fat-calculator',
    kicker: 'Health & Fitness',
    desc: 'Estimate body fat percentage via the U.S. Navy & BMI methods.',
  },
  {
    title: 'LCM Calculator',
    href: '/math/least-common-multiple-calculator',
    kicker: 'Math Solvers',
    desc: 'Find the Least Common Multiple with prime factorization steps.',
  },
];

export default function NotFound() {
  return (
    <div className={styles.nfShell}>
      <header className={styles.nfHeader}>
        <div className={styles.nfHeaderInner}>
          <Link href="/" className={styles.nfBrand}>
            <img src="/assets/numzyra-icon-sm.webp" alt="Numzyra Logo" width="28" height="28" style={{ borderRadius: '6px', objectFit: 'contain' }} />
            <span>
              num<span style={{ color: '#0284c7' }}>zyra</span>
            </span>
          </Link>
          <Link href="/" className={styles.nfHeaderLink}>
            All Calculators
          </Link>
        </div>
      </header>

      <main className={styles.nfMain}>
        <section className={styles.nfHeroCard} aria-labelledby="not-found-heading">
          <div className={styles.nfStatusTag}>Error 404 • Missing Route</div>
          <h1 id="not-found-heading" className={styles.nfTitle}>
            404 — Page Not Found
          </h1>
          <p className={styles.nfMessage}>
            The requested calculator or page does not exist or may have moved to an updated URL.
            Use the button below to return to our complete calculator directory or jump directly to
            a category or popular tool.
          </p>
          <div className={styles.nfActions}>
            <Link href="/" className={styles.nfPrimaryBtn}>
              Back to All Calculators
            </Link>
            <Link href="/scientific" className={styles.nfSecondaryBtn}>
              Open Scientific Calculator
            </Link>
          </div>
        </section>

        <section className={styles.nfSection} aria-labelledby="nf-categories-heading">
          <div className={styles.nfSectionHeader}>
            <h2 id="nf-categories-heading" className={styles.nfSectionTitle}>
              Main Calculator Categories
            </h2>
            <span className={styles.nfSectionBadge}>5 Suites</span>
          </div>
          <div className={styles.nfGridCategories}>
            {CATEGORY_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className={styles.nfCardLink}>
                <span className={styles.nfCardKicker}>{item.kicker}</span>
                <span className={styles.nfCardTitle}>{item.title}</span>
                <span className={styles.nfCardDesc}>{item.desc}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.nfSection} aria-labelledby="nf-popular-heading">
          <div className={styles.nfSectionHeader}>
            <h2 id="nf-popular-heading" className={styles.nfSectionTitle}>
              Popular Calculators
            </h2>
            <span className={styles.nfSectionBadge}>Most Used</span>
          </div>
          <div className={styles.nfGridPopular}>
            {POPULAR_TOOLS.map((tool) => (
              <Link key={tool.href} href={tool.href} className={styles.nfCardLink}>
                <span className={styles.nfCardKicker}>{tool.kicker}</span>
                <span className={styles.nfCardTitle}>{tool.title}</span>
                <span className={styles.nfCardDesc}>{tool.desc}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.nfFooter}>
        <div className={styles.nfFooterInner}>
          <span>100% Client-Side &amp; Private Calculation Suite</span>
          <nav className={styles.nfFooterLinks} aria-label="Trust and policy links">
            <Link href="/about" className={styles.nfFooterLink}>
              About Us
            </Link>
            <Link href="/methodology" className={styles.nfFooterLink}>
              Formula Standards
            </Link>
            <Link href="/security" className={styles.nfFooterLink}>
              Security
            </Link>
            <Link href="/privacy-policy" className={styles.nfFooterLink}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={styles.nfFooterLink}>
              Terms
            </Link>
            <Link href="/disclaimer" className={styles.nfFooterLink}>
              Disclaimer
            </Link>
            <Link href="/cookie-policy" className={styles.nfFooterLink}>
              Cookie Policy
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
