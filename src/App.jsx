import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sidebar from './components/Sidebar';
import ContentArea from './components/ContentArea';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const [activeSection, setActiveSection] = useState('overview');

  const getActiveSectionLabel = () => {
    switch (activeSection) {
      case 'overview': return 'Overview';
      case 'mission': return 'Our Mission';
      case 'vision': return 'Our Vision';
      case 'society': return 'HCS Society';
      case 'disclosure': return 'Mandatory Disclosure';
      case 'chairman': return 'Message From Chairman';
      case 'principal': return 'Message From Principal';
      case 'facts': return 'Quick Facts';
      case 'faqs': return 'FAQs';
      default: return 'Overview';
    }
  };

  const handleSectionChange = (sectionId) => {
    setActiveSection(sectionId);
    // Smooth scroll to main content area when section is changed on mobile
    const contentElement = document.getElementById('main-content-section');
    if (contentElement && window.innerWidth < 768) {
      contentElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="font-body-md antialiased min-h-screen flex flex-col bg-background text-on-surface">
      {/* Top Navigation Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow pt-20"> {/* pt-20 offsets the fixed navbar */}
        
        {/* Banner with Breadcrumbs */}
        <Hero 
          title="About us" 
          activeSectionLabel={getActiveSectionLabel()} 
        />

        {/* Mid-Section Grid Layout */}
        <section 
          id="main-content-section"
          className="max-w-max-width mx-auto px-margin-mobile md:px-gutter py-xl flex flex-col md:flex-row gap-8 lg:gap-16 scroll-mt-24"
        >
          {/* Sticky Side Navigation */}
          <Sidebar 
            activeSection={activeSection} 
            onSectionChange={handleSectionChange} 
          />

          {/* Interactive Dynamic Content Panel */}
          <ContentArea activeSection={activeSection} />
        </section>

      </main>

      {/* Multicolumn Footer */}
      <Footer />

      {/* Floating Action Button - Scroll to Top */}
      <ScrollToTop />
    </div>
  );
}

export default App;
