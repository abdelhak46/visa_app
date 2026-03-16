import { useLanguage } from '../context/LanguageContext'; // Adjust path as needed

export const Footer = () => {
  const { language } = useLanguage();
  
  const translations = {
    en: {
      footerText: 'Footer'
    },
    ar: {
      footerText: 'تذييل'
    }
  };

  const t = translations[language];

  return (
    <div className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p>{t.footerText}</p>
      </div>
    </div>
  );
};