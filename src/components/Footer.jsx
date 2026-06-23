import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary pt-16 pb-8 px-[24px] md:px-[80px]">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Column 1: Brand & Description */}
          <div className="md:col-span-4 space-y-6">
            <a href="#" className="block mb-6">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQso96qlbIvWITSpDjCNekWt6ifxWP9iIYBJA33ntaN4W37vsuobLWgquvzkZL6Gj2RBe-BCG8uBQTIQuuGwLu-MwTvH1dOgfnKRO3BAYJsKlCT9nuTm4YTqTzOi4QXdfK8EE2qYWXTkwG6Pk3IQKQ98hg4_ZnNF4sezI19VWRQoh9LGuutTkM3SJLBKArSNQ7-fu6jCFMr7f63dzk3iq3Czfjxjc_1ikeD8014O_Y-fMEEmGBxS6ACdhciWgU17h9C0wKiIypufY" 
                alt="Holy Cross School Logo" 
                className="h-16 w-auto object-contain brightness-0 invert" 
              />
            </a>
            <p className="font-body-md text-white/90 leading-relaxed max-w-sm text-left">
              A New Generation Educational Group committed to educate children for life and bring a change in society.
            </p>
            <div className="flex gap-4">
              <a 
                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors" 
                href="#"
                aria-label="Website Link"
              >
                <span className="material-symbols-outlined select-none text-white">language</span>
              </a>
              <a 
                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors" 
                href="#"
                aria-label="Video Link"
              >
                <span className="material-symbols-outlined select-none text-white">play_circle</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2 text-left">
            <h3 className="font-headline-md text-headline-md text-secondary-fixed mb-6 font-semibold">
              Quick Links
            </h3>
            <ul className="space-y-4">
              <li>
                <a className="font-body-md text-on-primary/90 hover:text-secondary-fixed transition-colors" href="#">
                  About Us
                </a>
              </li>
              <li>
                <a className="font-body-md text-on-primary/90 hover:text-secondary-fixed transition-colors" href="#">
                  Academics
                </a>
              </li>
              <li>
                <a className="font-body-md text-on-primary/90 hover:text-secondary-fixed transition-colors" href="#">
                  Admissions
                </a>
              </li>
              <li>
                <a className="font-body-md text-on-primary/90 hover:text-secondary-fixed transition-colors" href="#">
                  Mandatory Disclosure
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="md:col-span-3 text-left">
            <h3 className="font-headline-md text-headline-md text-secondary-fixed mb-6 font-semibold">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 group">
                <span className="material-symbols-outlined text-secondary-fixed bg-white/10 p-2 rounded-full group-hover:bg-secondary-container group-hover:text-on-secondary-container transition-all">
                  call
                </span>
                <div>
                  <p className="font-body-md text-on-primary/90">+91 83401 07969</p>
                  <p className="font-body-md text-on-primary/90">+91 94309 74797</p>
                </div>
              </li>
              <li className="flex items-center gap-4 group">
                <span className="material-symbols-outlined text-secondary-fixed bg-white/10 p-2 rounded-full group-hover:bg-secondary-container group-hover:text-on-secondary-container transition-all">
                  mail
                </span>
                <a 
                  className="font-body-md text-on-primary/90 hover:text-secondary-fixed transition-colors" 
                  href="mailto:holycross102@ymail.com"
                >
                  holycross102@ymail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Address */}
          <div className="md:col-span-3 text-left">
            <h3 className="font-headline-md text-headline-md text-secondary-fixed mb-6 font-semibold">
              Address
            </h3>
            <div className="flex items-start gap-3 mb-6">
              <span className="material-symbols-outlined text-secondary-fixed bg-white/10 p-2 rounded-full">
                location_on
              </span>
              <p className="font-body-md text-on-primary/90 leading-relaxed">
                NH-107, Chakla Chowk<br />
                Madhepura, Bihar - 852113
              </p>
            </div>
            <p className="font-body-md text-white/90">
              CBSE Affiliation No : 330388
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body-md text-on-primary/70 text-sm text-center md:text-left">
            © 2026 Holy Cross School Madhepura. All Rights Reserved. Affiliated to CBSE.
          </p>
          <div className="flex gap-6">
            <a className="font-body-md text-white/80 hover:text-white text-sm transition-colors" href="#">
              Privacy Policy
            </a>
            <a className="font-body-md text-white/80 hover:text-white text-sm transition-colors" href="#">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
