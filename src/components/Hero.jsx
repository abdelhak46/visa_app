import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext'; // Adjust path as needed

export default function Hero() {
  const { language } = useLanguage();
  
  const translations = {
    en: {
      trustedBy: 'Trusted by 10,000+ travelers',
      getYourVisa: 'Get Your Visa',
      fastAndEasy: 'Fast & Easy',
      subtitle: 'Do it with yourself - Simple, secure, and hassle-free visa applications from anywhere in the world',
      getStarted: 'Get Started',
      learnMore: 'Learn More'
    },
    ar: {
      trustedBy: 'م Trusted من قبل أكثر من 10000 مسافر',
      getYourVisa: 'احصل على تأشيرتك',
      fastAndEasy: 'سريع وسهل',
      subtitle: 'افعلها بنفسك - طلبات تأشيرات بسيطة وآمنة وخالية من المتاعب من أي مكان في العالم',
      getStarted: 'ابدأ الآن',
      learnMore: 'اعرف أكثر'
    }
  };

  const t = translations[language];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20">
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-950/85 via-green-900/80 to-green-950/85"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/15 backdrop-blur-md rounded-full border border-white/30 mb-10 shadow-xl hover:bg-white/20 transition-all duration-300">
          <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></span>
          <span className="text-white text-sm font-semibold tracking-wide">{t.trustedBy}</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-8 leading-tight drop-shadow-2xl">
          {t.getYourVisa}
          <br />
          <span className="bg-gradient-to-r from-green-100 via-green-300 to-green-500 bg-clip-text text-transparent animate-pulse">
            {t.fastAndEasy}
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-gray-100 mb-14 max-w-3xl mx-auto font-light drop-shadow-xl leading-relaxed">
          {t.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <a
            href="/evisa"
            className="group px-10 py-5 bg-gradient-to-r from-green-600 to-green-700 text-white
             text-lg font-bold rounded-xl hover:from-green-700 hover:to-green-800
              transform hover:scale-105 transition-all duration-300 shadow-2xl
               hover:shadow-blue-500/60 flex items-center justify-center gap-3"
          >
            {t.getStarted}
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
          </a>
          <button
            onClick={() => scrollToSection('about')}
            className="px-10 py-5 bg-white/20 backdrop-blur-md text-white text-lg font-bold rounded-xl hover:bg-white/30 border-2 border-white/40 hover:border-white/60 transition-all duration-300 shadow-xl flex items-center justify-center gap-3"
          >
            {t.learnMore}
          </button>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}