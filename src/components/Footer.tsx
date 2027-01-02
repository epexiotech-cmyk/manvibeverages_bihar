import { ExternalLink, Mail, MapPin, MessageCircle, Phone, Youtube } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { WaveDivider } from './WaveDivider';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="relative w-full bg-water-white text-slate-ink overflow-hidden">
      {/* Smooth Wave Transition from DealershipCTA */}
      <WaveDivider
        flip
        fillClassName="fill-royal-blue-dark"
        accentClassName="fill-aqua-sky/25"
      />

      <div className="w-[90%] mx-auto pt-12 pb-10">
        <div className="lg:pl-[36%]">
          <div className="block lg:grid lg:grid-cols-12 gap-10">
          {/* Brand Lockup */}
          <div className="lg:col-span-5 mb-8 lg:mb-0">
            <img
              src={siteConfig.assets.logos.full}
              alt={`${siteConfig.companyName} — ${siteConfig.brandName}`}
              loading="lazy"
              decoding="async"
              className="h-20 sm:h-24 w-auto object-contain"
            />

            {/* Invisible float spacer on mobile/tablet so footer text wraps around the 3D bottle */}
            <div
              aria-hidden="true"
              className="float-right w-[135px] sm:w-[210px] h-[270px] sm:h-[340px] ml-3 mb-2 lg:hidden"
            />

            <p className="mt-4 max-w-sm text-sm text-slate-ink-muted leading-relaxed">
              <strong className="text-royal-blue">{siteConfig.brandName}</strong> —{' '}
              {siteConfig.tagline}. {siteConfig.companyName} is a bottled water manufacturer in
              Bihar based in West Champaran, delivering hygienically packaged drinking water.
            </p>
          </div>

          {/* Plant & Office Address */}
          <div className="lg:col-span-4 mb-8 lg:mb-0">
            <h3 className="font-display text-base font-bold text-royal-blue uppercase tracking-wider">
              Plant &amp; Office
            </h3>
            <div className="mt-4 flex items-start gap-3 text-sm text-slate-ink-muted leading-relaxed">
              <MapPin className="h-5 w-5 text-aqua-sky-dark shrink-0 mt-0.5" />
              <div>
                <p>{siteConfig.contact.address}</p>
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 font-semibold text-aqua-sky-dark hover:text-royal-blue transition-colors"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 clear-both lg:clear-none">
            <h3 className="font-display text-base font-bold text-royal-blue uppercase tracking-wider">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="group inline-flex items-center gap-2.5 text-slate-ink-muted hover:text-royal-blue hover:translate-x-1 transition-all duration-300"
                >
                  <Phone className="h-4 w-4 text-aqua-sky-dark shrink-0 group-hover:scale-110 transition-transform" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-slate-ink-muted hover:text-royal-blue hover:translate-x-1 transition-all duration-300"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="group inline-flex items-center gap-2.5 text-slate-ink-muted hover:text-royal-blue hover:translate-x-1 transition-all duration-300 break-all"
                >
                  <Mail className="h-4 w-4 text-aqua-sky-dark shrink-0 group-hover:scale-110 transition-transform" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-slate-ink-muted hover:text-royal-blue hover:translate-x-1 transition-all duration-300"
                >
                  <Youtube className="h-4 w-4 text-red-600 shrink-0 group-hover:scale-110 transition-transform" />
                  <span>YouTube (@dhananjaypatel7443)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-aqua-sky/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-ink-light">
          <p className="text-center sm:text-left leading-relaxed">
            © {currentYear} {siteConfig.companyName}. All rights reserved. | Designed by{' '}
            <a
              href="https://epexio.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#EA580C] hover:text-[#C2410C] transition-colors"
            >
              Epexio Techno Solutions
            </a>
          </p>

          {/* Conditional FSSAI Rendering: Hidden completely while fssaiNumber is empty */}
          {siteConfig.fssaiNumber.trim() !== '' && (
            <p className="font-semibold text-royal-blue">
              FSSAI Lic. No.: {siteConfig.fssaiNumber}
            </p>
          )}
        </div>
        </div>
      </div>
    </footer>
  );
}
