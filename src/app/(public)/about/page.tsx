import Image from 'next/image';
import { WavingFlag } from '@/components/waving-flag';
import { GoldFlourish } from '@/components/brand-mark';

export default function About() {
  return (
    <>
      {/* Hero with Skyline and Waving Texas Flag */}
      <section className="relative min-h-[360px] sm:min-h-[420px] md:min-h-[480px] bg-primary text-on-primary flex items-center overflow-hidden py-12 sm:py-16 md:py-24">
        {/* San Antonio Skyline Background */}
        <img
          src="/photos/skyline.jpg"
          alt="San Antonio skyline at dusk"
          className="absolute inset-0 size-full object-cover object-[75%_center] sm:object-[center_35%]"
        />
        {/* Gradient overlays for high skyline visibility on the right and strong text contrast on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/30 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-primary/20" />

        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 md:px-16">
          <div className="relative max-w-2xl py-2 sm:py-4">
            {/* Animated Texas Flag positioned behind the text */}
            <div
              className="pointer-events-none absolute -left-2 sm:-left-6 top-1/2 -translate-y-1/2 w-[220px] sm:w-[360px] md:w-[480px] max-w-[75vw] opacity-20 sm:opacity-25 md:opacity-30 z-0 overflow-hidden"
              aria-hidden="true"
            >
              <div className="flag-cloth origin-left">
                <WavingFlag waving={true} />
              </div>
            </div>

            {/* Text Content in front of the flag */}
            <div className="relative z-10">
              <div className="text-heritage-gold font-bold text-xs uppercase tracking-widest flex items-center gap-2 mb-3 sm:mb-4">
                <span className="material-symbols-outlined text-sm icon-fill-1">star</span>
                Meet the Candidate
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-md" style={{ fontFamily: '"Libre Caslon Text", serif' }}>
                A Lifelong Texan,<br />Dedicated to Justice.
              </h1>
              <div className="flex items-center gap-1 text-heritage-gold mb-4 sm:mb-6">
                <GoldFlourish className="h-3.5 w-16 sm:h-4 sm:w-24" />
                <GoldFlourish flip className="h-3.5 w-16 sm:h-4 sm:w-24" />
              </div>
              <p className="text-inverse-on-surface opacity-95 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed drop-shadow-sm">
                With over 25 years of trial experience as prosecutor, private practitioner, and public defender, Deborah Dietzmann brings the balanced perspective and decisive leadership needed for County Court 12.
              </p>
            </div>
          </div>
        </div>

        <p className="absolute bottom-2 right-4 sm:bottom-3 sm:right-6 z-10 text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-heritage-gold/90 bg-primary/60 px-2.5 py-1 rounded backdrop-blur-sm border border-heritage-gold/20">
          San Antonio, Texas
        </p>
      </section>

      {/* Bio Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 md:px-16 bg-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">
          
          {/* Photo */}
          <div className="relative pr-3 pb-3 sm:pr-4 sm:pb-4 max-w-md mx-auto md:max-w-none w-full">
            <div className="absolute inset-0 bg-primary translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded"></div>
            <Image
              src="/headshot-2.jpeg"
              alt="Deborah Dietzmann"
              width={600}
              height={700}
              className="relative z-10 w-full object-cover shadow-xl rounded grayscale-[10%]"
            />
          </div>

          {/* Bio text */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3" style={{ fontFamily: '"Libre Caslon Text", serif' }}>
                Born &amp; Raised in San Antonio
              </h2>
              <div className="w-12 h-1 bg-heritage-gold mb-5"></div>
              <p className="text-base text-legal-gray leading-relaxed">
                Deborah Dietzmann was born at <strong className="text-primary">Lackland Air Force Base</strong> in San Antonio, Texas and has been a proud resident of San Antonio for more than 30 years.
              </p>
            </div>

            {/* Education */}
            <div className="border-l-4 border-heritage-gold pl-5 flex flex-col gap-4">
              <h3 className="font-bold text-primary uppercase tracking-wider text-sm">Education</h3>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-heritage-gold text-xl icon-fill-1 flex-shrink-0 mt-0.5">school</span>
                <div>
                  <div className="font-bold text-primary text-sm">Coronado High School</div>
                  <div className="text-legal-gray text-sm">Lubbock, Texas</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-heritage-gold text-xl icon-fill-1 flex-shrink-0 mt-0.5">school</span>
                <div>
                  <div className="font-bold text-primary text-sm">Texas Tech University</div>
                  <div className="text-legal-gray text-sm">B.S. Psychology, minor in English — <em>Magna Cum Laude</em></div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-heritage-gold text-xl icon-fill-1 flex-shrink-0 mt-0.5">gavel</span>
                <div>
                  <div className="font-bold text-primary text-sm">Texas A&amp;M School of Law</div>
                  <div className="text-legal-gray text-sm">Juris Doctor (J.D.) — Member of <em>Phi Delta Phi</em>, International Legal Honor Society</div>
                </div>
              </div>
            </div>

            {/* Quote */}
            <blockquote className="bg-surface-container rounded-xl p-6 border-l-4 border-secondary">
              <p className="text-legal-gray italic text-base leading-relaxed">
                "Dietzmann believes the judiciary must serve the public with integrity, impartiality, and respect for individual rights while strengthening both community safety and public trust."
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="py-20 px-5 md:px-16 bg-surface-container-low">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3" style={{ fontFamily: '"Libre Caslon Text", serif' }}>25 Years on Both Sides of the Courtroom</h2>
            <div className="w-24 h-1 bg-heritage-gold mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Prosecutor */}
            <div className="bg-white border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-heritage-gold text-xl icon-fill-1">policy</span>
              </div>
              <h3 className="font-bold text-primary text-lg" style={{ fontFamily: '"Libre Caslon Text", serif' }}>Assistant District Attorney</h3>
              <p className="text-secondary font-bold text-xs uppercase tracking-wider">Bexar County D.A.'s Office</p>
              <p className="text-legal-gray text-sm leading-relaxed">
                Began her career prosecuting both felony and misdemeanor cases — including drugs, thefts, burglaries, assaults, DWIs, intoxication manslaughter, white-collar crimes, immigration matters, and family violence cases.
              </p>
            </div>

            {/* Private Practice */}
            <div className="bg-white border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-heritage-gold flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-xl icon-fill-1">balance</span>
              </div>
              <h3 className="font-bold text-primary text-lg" style={{ fontFamily: '"Libre Caslon Text", serif' }}>Private Practitioner</h3>
              <p className="text-heritage-gold font-bold text-xs uppercase tracking-wider">Solo Practice</p>
              <p className="text-legal-gray text-sm leading-relaxed">
                After leaving the D.A.'s Office, Dietzmann opened a private practice and devoted much of her work to <strong>pro bono service</strong> for the community — providing legal help to those who could not otherwise afford representation.
              </p>
            </div>

            {/* Public Defender */}
            <div className="bg-white border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-xl icon-fill-1">shield</span>
              </div>
              <h3 className="font-bold text-primary text-lg" style={{ fontFamily: '"Libre Caslon Text", serif' }}>Public Defender</h3>
              <p className="text-secondary font-bold text-xs uppercase tracking-wider">Currently Serving</p>
              <p className="text-legal-gray text-sm leading-relaxed">
                Currently serving as a public defender, advocating for the constitutional rights of individuals within the criminal justice system and working toward the betterment of the community as a whole.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Passionate About */}
      <section className="py-20 px-5 md:px-16 bg-primary text-on-primary">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-heritage-gold font-bold text-xs uppercase tracking-widest flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-sm icon-fill-1">favorite</span>
              What She Stands For
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-on-primary mb-6" style={{ fontFamily: '"Libre Caslon Text", serif' }}>
              Community + Courts + Law Enforcement
            </h2>
            <p className="text-base text-inverse-on-surface opacity-90 leading-relaxed">
              Deborah Dietzmann is passionate about public policies that strengthen partnerships between the community, the judiciary, and law enforcement. She believes public safety is best achieved when courts work collaboratively with law enforcement to enforce the law without bias and within the limits of our Constitution.
            </p>
            <p className="text-base text-inverse-on-surface opacity-90 leading-relaxed mt-4">
              Dietzmann values policies that promote accountability, uphold the rule of law, and support officers in safely carrying out their duties.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { icon: 'handshake', label: 'Community Partnerships', desc: 'Strengthening the relationship between courts, citizens, and local organizations.' },
              { icon: 'local_police', label: 'Law Enforcement Support', desc: 'Backing officers who carry out their duties safely and within the Constitution.' },
              { icon: 'account_balance', label: 'Rule of Law', desc: 'Every ruling grounded in law, fact, and the highest ethical standards.' },
              { icon: 'how_to_vote', label: 'Public Trust', desc: 'An accessible, transparent courtroom the community can be proud of.' },
            ].map(({ icon, label, desc }) => (
              <div key={label} className="flex items-start gap-4 bg-on-primary/5 border border-on-primary/10 p-4 rounded-xl">
                <span className="material-symbols-outlined text-2xl text-heritage-gold icon-fill-1 flex-shrink-0 mt-0.5">{icon}</span>
                <div>
                  <div className="font-bold text-on-primary text-sm uppercase tracking-wider">{label}</div>
                  <div className="text-inverse-on-surface opacity-80 text-sm">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
