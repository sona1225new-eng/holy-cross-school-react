import React, { useState } from 'react';

export default function ContentArea({ activeSection }) {
  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    if (openFaq === index) {
      setOpenFaq(null);
    } else {
      setOpenFaq(index);
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="font-headline-md text-headline-md text-on-surface-variant mb-6 mt-0">
              Holy Cross School - Nurturing Excellence Since 2004
            </h3>
            <div className="flex flex-col xl:flex-row gap-8 mb-8">
              <div className="flex-1 space-y-6">
                <p className="leading-relaxed">
                  Holy Cross School, Madhepura is run under the aegis of the Holy Cross Educational Society, 
                  a non-profit-making society dedicated to the cause of quality education. Established in 2004, 
                  the school was founded with a vision to provide holistic and value-based education to the children 
                  of Madhepura and its surrounding areas.
                </p>
                <p className="leading-relaxed">
                  Recognizing the need for higher secondary education in the region, the school was upgraded to the 
                  secondary level in 2012. Today, it stands as a premier senior secondary school, offering comprehensive 
                  academic programs in both Science and Commerce streams, empowering students to pursue their chosen 
                  career paths with confidence.
                </p>
                <p className="leading-relaxed font-semibold text-primary">
                  We believe in the dignity and worth of each student and recognise the importance of their 
                  responsibilities to the world community. All youth should have equal education opportunities consistent 
                  with their capabilities and personal and social needs.
                </p>
              </div>
              <div className="xl:w-5/12 flex-shrink-0">
                <div className="rounded-lg overflow-hidden border border-outline-variant/20 shadow-ambient p-2 bg-white transform rotate-1 transition-transform hover:rotate-0 duration-300">
                  <img 
                    className="w-full h-auto rounded object-cover aspect-4/3" 
                    alt="Students in smart green and white school uniforms actively participating in a classroom activity" 
                    src="https://lh3.googleusercontent.com/aida/AP1WRLsCw8CBtFeBqkmyr27GFNrYWM4WF72RDMaZBxNRDngnt5ED1a7FhmeF-6oaOuG8RMKmAE7VXgkDyMvFtsP8iUniGz2BCOPdJqoNtsQRKASBwEhmyQ59ec1dIy5MHI9t5M0AUV1wy9Sv1TyvBI2dOpFJaVlXCfisUluUsLS5_Nuex7bnosAGGa8bdeVuvBD3utQUppyD_hiZlYaSkZGQ5-DIyBPX__RvVBoRyRr8LeL_t9WMfjcH5I_sZvU"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <p className="leading-relaxed">
                Spread across a sprawling 3-acre campus, Holy Cross School provides a serene and conducive environment 
                for learning. The campus is equipped with modern facilities, including well-ventilated classrooms, 
                state-of-the-art science and computer laboratories, a richly stocked library, and expansive playgrounds 
                to support physical education and sports.
              </p>
              <p className="leading-relaxed">
                Apart from academics, HCS Madhepura ensures that the students have all opportunities for honing their 
                co-curricular inclinations through sports, performing and visual arts, oratory and other creative pursuits. 
                Within a short time, the school has distinguished itself in the field of education in the region, 
                consistently producing excellent academic results and well-rounded individuals.
              </p>
            </div>
            {/* Campus Image Full Width */}
            <div className="mt-12 rounded-xl overflow-hidden shadow-ambient">
              <img 
                className="w-full h-auto object-cover" 
                alt="A wide panoramic view of a modern school campus building" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPt3k_QMS1_SQfKG69YX44o8QUl-G7_2JFXrryATztyYSVDKUqbmtjbryOLmWCqlgMvETy3QEpxBoPb0ixmX4AM1EWoayQOxPeh_lAbhpNpqetV2TfXpZ_6X9Nk1SZY4xD2UILwlS_sVGEjtrUXUKQyYgdypLp_o7Hd2xw5xtCk4iGFFiwMKrOmV8mTufcOCgigEbTbK-pmZaj9zknfnAykBHSIjAEe0xrbFxg5AZpJxGojBVpuTwi_MgAviP3-flPjetOsqwaAIg"
              />
            </div>
          </div>
        );

      case 'mission':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="font-headline-md text-headline-md text-on-surface-variant mb-6 mt-0">
              Our Mission
            </h3>
            <p className="leading-relaxed">
              At Holy Cross School, our mission is to empower students to lead, inspire, and succeed in a rapidly changing global society. We are committed to fostering a supportive community that prioritizes both academic rigor and holistic personal development.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-6 rounded-lg border border-outline-variant/30 shadow-ambient hover:-translate-y-1 transition-all duration-300">
                <span className="material-symbols-outlined text-4xl text-primary mb-4">school</span>
                <h4 className="font-title-lg text-primary mb-2">Academic Rigor</h4>
                <p className="text-body-md text-on-surface/80">
                  Providing cutting-edge educational resources and a curriculum that stimulates intellectual curiosity and analytical thought.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border border-outline-variant/30 shadow-ambient hover:-translate-y-1 transition-all duration-300">
                <span className="material-symbols-outlined text-4xl text-brand-gold mb-4">favorite</span>
                <h4 className="font-title-lg text-primary mb-2">Character Building</h4>
                <p className="text-body-md text-on-surface/80">
                  Instilling core moral values, empathy, respect, and civic responsibility, raising students who care for the global community.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border border-outline-variant/30 shadow-ambient hover:-translate-y-1 transition-all duration-300">
                <span className="material-symbols-outlined text-4xl text-primary mb-4">groups</span>
                <h4 className="font-title-lg text-primary mb-2">Inclusivity</h4>
                <p className="text-body-md text-on-surface/80">
                  Ensuring equal educational access to students of all backgrounds and supporting individual capabilities with personalized guidance.
                </p>
              </div>
            </div>
          </div>
        );

      case 'vision':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="font-headline-md text-headline-md text-on-surface-variant mb-6 mt-0">
              Our Vision
            </h3>
            <div className="bg-secondary-container/10 border-l-4 border-brand-gold p-6 rounded-r-lg my-6">
              <p className="font-headline-md italic text-primary leading-relaxed">
                "To be a progressive center of learning that fosters intellectual excellence, moral strength, and dynamic leadership in every student, guiding them to light up the paths of tomorrow."
              </p>
            </div>
            <p className="leading-relaxed">
              We envision Holy Cross School Madhepura as an educational sanctuary that integrates modern technological skills with traditional Indian values. Our focus remains on preparing lifelong learners who are innovative, compassionate, and equipped to resolve global challenges.
            </p>
            <h4 className="font-headline-md text-title-lg text-primary mt-8 mb-4">Our Core Values</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {['Integrity', 'Excellence', 'Empathy', 'Responsibility'].map((value, i) => (
                <div key={i} className="bg-[#F8F5EF] p-4 text-center rounded-md border border-outline-variant/20">
                  <p className="font-title-lg text-brand-gold font-bold">{value}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'society':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="font-headline-md text-headline-md text-on-surface-variant mb-6 mt-0">
              Holy Cross Educational Society
            </h3>
            <p className="leading-relaxed">
              Holy Cross School Madhepura functions under the management and vision of the <strong>Holy Cross Educational Society</strong>. Established by visionary educationalists and philanthropists, the society aims to bring standard, high-caliber CBSE education to regions in Bihar that require educational advancement.
            </p>
            <p className="leading-relaxed">
              The society ensures that the school is stocked with state-of-the-art facilities, regularly updates learning models, and conducts specialized training programs for the teaching staff.
            </p>
            <div className="bg-[#F8F5EF] p-6 rounded-lg border border-outline-variant/30 mt-6">
              <h4 className="font-title-lg text-primary mb-4 font-bold">Key Objectives of the Society</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li>Providing affordable, premium senior secondary education.</li>
                <li>Sponsoring scholarships for meritorious students from marginalized families.</li>
                <li>Constructing green, energy-efficient school campuses in rural and semi-urban belts.</li>
                <li>Conducting free community literacy drives and adult education support programs.</li>
              </ul>
            </div>
          </div>
        );

      case 'disclosure':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="font-headline-md text-headline-md text-on-surface-variant mb-6 mt-0">
              Mandatory Public Disclosure
            </h3>
            <p className="leading-relaxed">
              In compliance with the Central Board of Secondary Education (CBSE) guidelines, we display the essential informational documentation regarding Holy Cross School's governance, infrastructure, and financial health.
            </p>
            <div className="overflow-x-auto mt-6 shadow-ambient rounded-lg border border-outline-variant/30">
              <table className="min-w-full bg-white">
                <thead>
                  <tr className="bg-primary text-on-primary">
                    <th className="py-3 px-6 text-left">Document / Information Name</th>
                    <th className="py-3 px-6 text-center">Status</th>
                    <th className="py-3 px-6 text-center">Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {[
                    'Affiliation & Upgradation Letter',
                    'Trust / Society Registration Document',
                    'No Objection Certificate (NOC) from State Govt',
                    'Building Safety Certificate (as per National Building Code)',
                    'Fire Safety Certificate',
                    'Water Health & Sanitation Quality Certificate',
                    'Fee Structure of the School',
                    'Annual Academic Calendar'
                  ].map((doc, idx) => (
                    <tr key={idx} className="hover:bg-surface-container-low transition-colors">
                      <td className="py-4 px-6 text-on-surface font-medium">{doc}</td>
                      <td className="py-4 px-6 text-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                          Verified
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <a href="#" className="text-primary hover:text-brand-gold font-bold inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">download</span> PDF
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'chairman':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="font-headline-md text-headline-md text-on-surface-variant mb-6 mt-0">
              Message From Chairman
            </h3>
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="flex-1 space-y-4">
                <p className="leading-relaxed italic font-medium text-lg text-primary">
                  "Education is the most powerful weapon which you can use to change the world."
                </p>
                <p className="leading-relaxed">
                  Dear Parents and Well-wishers,
                </p>
                <p className="leading-relaxed">
                  Since our inception in 2004, Holy Cross School has consistently worked towards providing a balanced platform of academic growth and value-centric development. We believe in providing our children with roots to stand firm and wings to fly high.
                </p>
                <p className="leading-relaxed">
                  Our investment in modern laboratories, digital reading hubs, and sports training facilities stems from our core belief that education must go beyond textbook learning. I welcome you all to be partners in this beautiful journey of nurturing the leaders of tomorrow.
                </p>
                <p className="font-bold text-primary mt-6">
                  Dr. Joseph Thomas<br />
                  <span className="text-sm text-brand-gold font-semibold">Chairman, Holy Cross Educational Society</span>
                </p>
              </div>
              <div className="w-full lg:w-4/12 flex-shrink-0 flex justify-center">
                <div className="bg-white p-4 rounded-xl border border-outline-variant/30 shadow-ambient text-center w-64">
                  <div className="w-48 h-48 rounded-full bg-surface-dim mx-auto mb-4 flex items-center justify-center text-primary text-6xl font-bold border-4 border-brand-gold">
                    JT
                  </div>
                  <h4 className="font-bold text-primary">Dr. Joseph Thomas</h4>
                  <p className="text-sm text-on-surface-variant font-medium">Chairman</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'principal':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="font-headline-md text-headline-md text-on-surface-variant mb-6 mt-0">
              Message From Principal
            </h3>
            <div className="flex flex-col lg:flex-row-reverse gap-8 items-start">
              <div className="flex-1 space-y-4">
                <p className="leading-relaxed">
                  Dear Students, Parents, and Guardians,
                </p>
                <p className="leading-relaxed">
                  It gives me immense pleasure to welcome you to the dynamic community of Holy Cross School, Madhepura. We look at schooling as an opportunity to build a curious, analytical, and resilient spirit in kids.
                </p>
                <p className="leading-relaxed">
                  Our pedagogy focuses on inquiry-based learning, where classroom concepts are connected directly to real-world applications. We encourage our students to actively participate in sports, coding labs, social clubs, and art events. Under our guidance, every child is supported to identify their unique genius.
                </p>
                <p className="leading-relaxed">
                  Let us work collaboratively to guide our children towards a stellar future.
                </p>
                <p className="font-bold text-primary mt-6">
                  Sr. Mary Grace<br />
                  <span className="text-sm text-brand-gold font-semibold">Principal, HCS Madhepura</span>
                </p>
              </div>
              <div className="w-full lg:w-4/12 flex-shrink-0 flex justify-center">
                <div className="bg-white p-4 rounded-xl border border-outline-variant/30 shadow-ambient text-center w-64">
                  <div className="w-48 h-48 rounded-full bg-surface-dim mx-auto mb-4 flex items-center justify-center text-primary text-6xl font-bold border-4 border-brand-gold">
                    MG
                  </div>
                  <h4 className="font-bold text-primary">Sr. Mary Grace</h4>
                  <p className="text-sm text-on-surface-variant font-medium">Principal</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'facts':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="font-headline-md text-headline-md text-on-surface-variant mb-6 mt-0">
              Quick Facts
            </h3>
            <p className="leading-relaxed">
              Take a glance at key performance metrics and institutional details of Holy Cross School Madhepura.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-6">
              {[
                { count: '2004', label: 'Established Year' },
                { count: '3-Acre', label: 'Sprawling Green Campus' },
                { count: '1:25', label: 'Teacher-Student Ratio' },
                { count: '1500+', label: 'Enrolled Students' },
                { count: '60+', label: 'Expert Teaching Faculty' },
                { count: '100%', label: 'CBSE Pass Percentage' }
              ].map((fact, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-outline-variant/30 shadow-ambient text-center hover:shadow-lg transition-shadow duration-300">
                  <p className="text-3xl md:text-4xl font-headline-lg text-primary mb-2 font-bold">{fact.count}</p>
                  <p className="text-sm md:text-base font-semibold text-brand-gold">{fact.label}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'faqs':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="font-headline-md text-headline-md text-on-surface-variant mb-6 mt-0">
              Frequently Asked Questions (FAQs)
            </h3>
            <div className="space-y-4 mt-6">
              {[
                {
                  q: "What curriculum does Holy Cross School Madhepura follow?",
                  a: "The school is affiliated with the Central Board of Secondary Education (CBSE), New Delhi. We offer curriculum patterns aligned with the National Education Policy (NEP) for both secondary and senior secondary levels, with specialized Science and Commerce streams."
                },
                {
                  q: "Does the school provide student transport?",
                  a: "Yes, the school operates a comprehensive fleet of buses equipped with GPS systems and experienced drivers. The route spans across major locations in Madhepura town and neighboring limits."
                },
                {
                  q: "What is the admissions criteria for the academic year 2026?",
                  a: "Admission forms are open in early January. Students seeking admission in higher classes are evaluated through an interactive admission test. For Nursery/KG classes, direct interactive interaction with parents is conducted."
                },
                {
                  q: "What facilities are available for extra-curricular development?",
                  a: "HCS hosts spacious football and cricket grounds, indoor basketball courts, a dedicated performing arts auditorium, music rooms, computer learning zones, and regular debating tournaments."
                }
              ].map((faq, i) => (
                <div key={i} className="border border-outline-variant/40 rounded-lg overflow-hidden bg-white shadow-ambient">
                  <button
                    onClick={() => toggleFaq(i)}
                    className="w-full py-4 px-6 text-left flex justify-between items-center bg-[#F8F5EF] hover:bg-[#FAF8F5] transition-colors focus:outline-none"
                  >
                    <span className="font-bold text-primary text-base md:text-lg">{faq.q}</span>
                    <span className="material-symbols-outlined text-brand-gold select-none">
                      {openFaq === i ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
                    </span>
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      openFaq === i ? 'max-h-48' : 'max-h-0'
                    }`}
                  >
                    <div className="p-6 border-t border-outline-variant/20 text-body-md text-on-surface/90 leading-relaxed">
                      {faq.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getSectionTitle = () => {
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
      default: return '';
    }
  };

  return (
    <div className="w-full md:w-3/4">
      <div className="mb-10 pb-4 border-b-2 border-primary w-max">
        <h2 className="font-headline-lg text-headline-lg text-primary select-none">
          {getSectionTitle()}
        </h2>
      </div>
      <div className="prose prose-lg max-w-none text-on-surface font-body-lg text-body-lg">
        {renderContent()}
      </div>
    </div>
  );
}
