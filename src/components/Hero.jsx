import React from 'react';

export default function Hero({ title = "About us", activeSectionLabel = "Overview" }) {
  return (
    <section className="relative w-full h-[350px] md:h-[450px] bg-surface-container-high overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ 
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDmE54fSUF1Y1p7-AqmQqhkHZBH5o6hK37S6mlu8m4WcauhOu1Rjy9WDDLgeOKsw4Oi14oxhsIcLWkugcp6TcTz9sCPIIckxBGgcgNP4F31vqjNFOrv56iBD-MILTfypHbf6NpPC1OpyRxtcJx_HgQDf1ivDLtLJbbDcQcAQtzgYUTPsti5MLxCHVoQyiyNttw15NgBKGlAnjvFpBTMC7UF12H6yKxlZUCHm2BNoIxZlRKXk6Pt1q4NSTLPKjoGrR29bNzeeWKbJfQ')` 
        }}
        data-alt="A wide angle photograph of a large, modern school campus building with grand architecture, surrounded by green lawns and palm trees under a clear blue sky."
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="relative h-full max-w-max-width mx-auto px-margin-mobile md:px-gutter flex flex-col justify-end pb-12">
        <h1 className="font-display-lg text-display-lg text-white mb-4 drop-shadow-md">
          {title}
        </h1>
        <nav aria-label="Breadcrumb" className="flex text-sm text-white/80 font-label-lg">
          <ol className="inline-flex items-center space-x-1 md:space-x-2">
            <li className="inline-flex items-center">
              <a className="hover:text-secondary-fixed transition-colors" href="#">Home</a>
            </li>
            <li className="flex items-center">
              <span className="material-symbols-outlined text-sm mx-1">chevron_right</span>
              <a className="hover:text-secondary-fixed transition-colors" href="#">About HCS</a>
            </li>
            <li className="flex items-center">
              <span className="material-symbols-outlined text-sm mx-1">chevron_right</span>
              <span className="text-white font-medium">{activeSectionLabel}</span>
            </li>
          </ol>
        </nav>
      </div>
    </section>
  );
}
