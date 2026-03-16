import { Users, Smartphone, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext'; // Adjust path as needed

export default function About() {
  const { language } = useLanguage();
  
  const translations = {
    en: {
      title: 'About <span className="text-green-600">VisaHub</span>',
      description: 'We know filling out visa forms is frustrating. That\'s why we built a platform that adapts to your needs - making the process simple for everyone, on any device.',
      features: [
        {
          title: 'For Everyone',
          description: 'Whether you\'re tech-savvy or not, young or old - our platform adapts to you'
        },
        {
          title: 'Any Device',
          description: 'Perfect experience on desktop, tablet, or mobile - works everywhere'
        },
        {
          title: 'Easy to Use',
          description: 'Simple forms that guide you step by step, no technical knowledge needed'
        }
      ]
    },
    ar: {
      title: 'حول <span className="text-green-600">VisaHub</span>',
      description: 'نعلم أن ملء نماذج التأشيرات مرهق. لهذا السبب قمنا ببناء منصة تتكيف مع احتياجاتك - مما يجعل العملية بسيطة للجميع، على أي جهاز.',
      features: [
        {
          title: 'لكل شخص',
          description: 'سواء كنت متمكنًا من التكنولوجيا أم لا، شابًا أو مسنًا - تتكيف منصتنا معك'
        },
        {
          title: 'أي جهاز',
          description: 'تجربة مثالية على سطح المكتب أو الجهاز اللوحي أو الهاتف المحمول - تعمل في كل مكان'
        },
        {
          title: 'سهل الاستخدام',
          description: 'نماذج بسيطة توجهك خطوة بخطوة، لا حاجة لمعرفة تقنية'
        }
      ]
    }
  };

  const t = translations[language];

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
            dangerouslySetInnerHTML={{ __html: t.title }}
          ></h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {t.features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-xl hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-green-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}