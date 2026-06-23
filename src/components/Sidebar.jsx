import React from 'react';

export default function Sidebar({ activeSection, onSectionChange }) {
  const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'mission', label: 'Our Mission' },
    { id: 'vision', label: 'Our Vision' },
    { id: 'society', label: 'HCS Society' },
    { id: 'disclosure', label: 'Mandatory Disclosure' },
    { id: 'chairman', label: 'Message From Chairman' },
    { id: 'principal', label: 'Message From Principal' },
    { id: 'facts', label: 'Quick Facts' },
    { id: 'faqs', label: 'FAQs' }
  ];

  return (
    <aside className="w-full md:w-1/4 flex-shrink-0">
      <div className="bg-[#F8F5EF] rounded-lg border border-outline-variant/30 shadow-ambient p-6 sticky top-28 transition-all duration-300">
        <h2 className="font-headline-md text-title-lg text-primary mb-6 pb-4 border-b border-outline-variant/50">
          In This Section
        </h2>
        <ul className="space-y-2 font-body-md text-body-md">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <li key={section.id}>
                <button
                  onClick={() => onSectionChange(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all text-left ${
                    isActive 
                      ? 'nav-item-active shadow-sm' 
                      : 'text-on-surface hover:bg-surface-container hover:text-primary'
                  }`}
                >
                  <span 
                    className="material-symbols-outlined text-brand-gold text-sm" 
                    style={{ fontVariationSettings: `'FILL' ${isActive ? 1 : 0}` }}
                  >
                    check_circle
                  </span>
                  {section.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
