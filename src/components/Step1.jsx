import React, { useState, useEffect } from 'react';
import { ChevronDown, AlertCircle, Search } from 'lucide-react';

// Country data and helper components remain unchanged
const countries = [
  { code: 'DZ', name: 'Algeria', dialCode: '+213', flag: 'https://flagcdn.com/w40/dz.png  ', length: 9, nationality: 'Algerian' },
  { code: 'SA', name: 'Saudi Arabia', dialCode: '+966', flag: 'https://flagcdn.com/w40/sa.png  ', length: 9, nationality: 'Saudi Arabian' },
  { code: 'EG', name: 'Egypt', dialCode: '+20', flag: 'https://flagcdn.com/w40/eg.png  ', length: 10, nationality: 'Egyptian' },
  { code: 'AE', name: 'UAE', dialCode: '+971', flag: 'https://flagcdn.com/w40/ae.png  ', length: 9, nationality: 'Emirati' },
  { code: 'MA', name: 'Morocco', dialCode: '+212', flag: 'https://flagcdn.com/w40/ma.png  ', length: 9, nationality: 'Moroccan' },
  { code: 'TN', name: 'Tunisia', dialCode: '+216', flag: 'https://flagcdn.com/w40/tn.png  ', length: 8, nationality: 'Tunisian' },
  { code: 'LY', name: 'Libya', dialCode: '+218', flag: 'https://flagcdn.com/w40/ly.png  ', length: 9, nationality: 'Libyan' },
  { code: 'SD', name: 'Sudan', dialCode: '+249', flag: 'https://flagcdn.com/w40/sd.png  ', length: 9, nationality: 'Sudanese' },
  { code: 'IQ', name: 'Iraq', dialCode: '+964', flag: 'https://flagcdn.com/w40/iq.png  ', length: 10, nationality: 'Iraqi' },
  { code: 'JO', name: 'Jordan', dialCode: '+962', flag: 'https://flagcdn.com/w40/jo.png  ', length: 9, nationality: 'Jordanian' },
  { code: 'LB', name: 'Lebanon', dialCode: '+961', flag: 'https://flagcdn.com/w40/lb.png  ', length: 8, nationality: 'Lebanese' },
  { code: 'SY', name: 'Syria', dialCode: '+963', flag: 'https://flagcdn.com/w40/sy.png  ', length: 9, nationality: 'Syrian' },
  { code: 'YE', name: 'Yemen', dialCode: '+967', flag: 'https://flagcdn.com/w40/ye.png  ', length: 9, nationality: 'Yemeni' },
  { code: 'OM', name: 'Oman', dialCode: '+968', flag: 'https://flagcdn.com/w40/om.png  ', length: 8, nationality: 'Omani' },
  { code: 'KW', name: 'Kuwait', dialCode: '+965', flag: 'https://flagcdn.com/w40/kw.png  ', length: 8, nationality: 'Kuwaiti' },
  { code: 'QA', name: 'Qatar', dialCode: '+974', flag: 'https://flagcdn.com/w40/qa.png  ', length: 8, nationality: 'Qatari' },
  { code: 'BH', name: 'Bahrain', dialCode: '+973', flag: 'https://flagcdn.com/w40/bh.png  ', length: 8, nationality: 'Bahraini' },
  { code: 'PS', name: 'Palestine', dialCode: '+970', flag: 'https://flagcdn.com/w40/ps.png  ', length: 9, nationality: 'Palestinian' },
  { code: 'FR', name: 'France', dialCode: '+33', flag: 'https://flagcdn.com/w40/fr.png  ', length: 9, nationality: 'French' },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: 'https://flagcdn.com/w40/gb.png  ', length: 10, nationality: 'British' },
  { code: 'DE', name: 'Germany', dialCode: '+49', flag: 'https://flagcdn.com/w40/de.png  ', length: 10, nationality: 'German' },
  { code: 'US', name: 'United States', dialCode: '+1', flag: 'https://flagcdn.com/w40/us.png  ', length: 10, nationality: 'American' },
  { code: 'CA', name: 'Canada', dialCode: '+1', flag: 'https://flagcdn.com/w40/ca.png  ', length: 10, nationality: 'Canadian' },
  { code: 'TR', name: 'Turkey', dialCode: '+90', flag: 'https://flagcdn.com/w40/tr.png  ', length: 10, nationality: 'Turkish' },
];

// Helper component for flag display
const FlagImage = ({ countryCode, className = "w-5 h-3" }) => {
  const country = countries.find(c => c.code === countryCode);
  return (
    <img 
      src={country?.flag || 'https://flagcdn.com/w40/xx.png  '} 
      alt={`${countryCode} flag`}
      className={className}
      loading="lazy"
    />
  );
};

// --- Reusable Selectors (NationalitySelector, CountrySelector, PhoneInput) remain unchanged ---
// (They are long, so we keep them as in your original code)

const NationalitySelector = ({ value, onChange, name, error, required, label, language }) => {
  const [showList, setShowList] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCountries = countries.filter(country =>
    country.nationality.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedCountry = countries.find(c => c.nationality === value);

  const handleSelect = (country) => {
    onChange({ target: { name, value: country.nationality } });
    setShowList(false);
    setSearchTerm('');
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowList(!showList)}
          className={`w-full flex items-center justify-between border rounded-lg px-4 py-3 text-sm text-left transition-colors ${
            error 
              ? 'border-red-500 bg-red-50' 
              : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200'
          }`}
        >
          <span className="flex items-center gap-3">
            {selectedCountry ? (
              <>
                <FlagImage countryCode={selectedCountry.code} className="w-6 h-4" />
                <span className="font-medium text-gray-900">{selectedCountry.nationality}</span>
              </>
            ) : (
              <span className="text-gray-500 flex items-center gap-2">
                <Search className="w-4 h-4" />
                {language === 'ar' ? 'اختر الجنسية' : 'Select nationality'}
              </span>
            )}
          </span>
          <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showList ? 'rotate-180' : ''}`} />
        </button>

        {showList && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setShowList(false)} />
            <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-hidden">
              <div className="p-2 border-b border-gray-200 bg-gray-50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={language === 'ar' ? 'بحث...' : 'Search...'}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
              
              <div className="overflow-y-auto max-h-64">
                {filteredCountries.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => handleSelect(country)}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors text-left ${
                      value === country.nationality ? 'bg-blue-100' : 'hover:bg-gray-50'
                    }`}
                  >
                    <FlagImage countryCode={country.code} className="w-6 h-4" />
                    <span className="text-sm font-medium text-gray-900">{country.nationality}</span>
                  </button>
                ))}
                {filteredCountries.length === 0 && (
                  <div className="px-4 py-6 text-sm text-gray-500 text-center">
                    {language === 'ar' ? 'لا توجد نتائج' : 'No results found'}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
};

const CountrySelector = ({ value, onChange, name, error, required, label, language }) => {
  const [showList, setShowList] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedCountry = countries.find(c => c.name === value);

  const handleSelect = (country) => {
    onChange({ target: { name, value: country.name } });
    setShowList(false);
    setSearchTerm('');
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowList(!showList)}
          className={`w-full flex items-center justify-between border rounded-lg px-4 py-3 text-sm text-left transition-colors ${
            error 
              ? 'border-red-500 bg-red-50' 
              : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200'
          }`}
        >
          <span className="flex items-center gap-3">
            {selectedCountry ? (
              <>
                <FlagImage countryCode={selectedCountry.code} className="w-6 h-4" />
                <span className="font-medium text-gray-900">{selectedCountry.name}</span>
              </>
            ) : (
              <span className="text-gray-500 flex items-center gap-2">
                <Search className="w-4 h-4" />
                {language === 'ar' ? 'اختر الدولة' : 'Select country'}
              </span>
            )}
          </span>
          <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showList ? 'rotate-180' : ''}`} />
        </button>

        {showList && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setShowList(false)} />
            <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-hidden">
              <div className="p-2 border-b border-gray-200 bg-gray-50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={language === 'ar' ? 'بحث...' : 'Search...'}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
              
              <div className="overflow-y-auto max-h-64">
                {filteredCountries.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => handleSelect(country)}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors text-left ${
                      value === country.name ? 'bg-blue-100' : 'hover:bg-gray-50'
                    }`}
                  >
                    <FlagImage countryCode={country.code} className="w-6 h-4" />
                    <span className="text-sm font-medium text-gray-900">{country.name}</span>
                  </button>
                ))}
                {filteredCountries.length === 0 && (
                  <div className="px-4 py-6 text-sm text-gray-500 text-center">
                    {language === 'ar' ? 'لا توجد نتائج' : 'No results found'}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
    </div>
  );
};

const PhoneInput = ({ value, onChange, name, error, required, label, language }) => {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [showCountryList, setShowCountryList] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (value) {
      const dialCode = countries.find(c => value.startsWith(c.dialCode));
      if (dialCode) {
        setSelectedCountry(dialCode);
        setPhoneNumber(value.substring(dialCode.dialCode.length));
      }
    }
  }, [value]);

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.dialCode.includes(searchTerm)
  );

  const handlePhoneChange = (e) => {
    const input = e.target.value.replace(/\D/g, '');
    if (input.length <= selectedCountry.length) {
      setPhoneNumber(input);
      const fullNumber = `${selectedCountry.dialCode}${input}`;
      onChange({ target: { name, value: fullNumber } });
    }
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowCountryList(false);
    setSearchTerm('');
    const fullNumber = `${country.dialCode}${phoneNumber}`;
    onChange({ target: { name, value: fullNumber } });
  };

  const isComplete = phoneNumber.length === selectedCountry.length;

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <div className={`flex border rounded-lg overflow-hidden transition-colors ${
          error 
            ? 'border-red-500' 
            : isComplete 
              ? 'border-green-500' 
              : 'border-gray-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200'
        }`}>
          <button
            type="button"
            onClick={() => setShowCountryList(!showCountryList)}
            className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-r border-gray-300 hover:bg-gray-100 transition-colors min-w-[150px]"
          >
            <FlagImage countryCode={selectedCountry.code} className="w-6 h-4" />
            <div className="flex flex-col items-start">
              <span className="text-xs text-gray-500">{selectedCountry.code}</span>
              <span className="text-sm font-medium text-gray-700">{selectedCountry.dialCode}</span>
            </div>
            <ChevronDown className={`w-4 h-4 text-gray-500 ml-auto transition-transform ${showCountryList ? 'rotate-180' : ''}`} />
          </button>
          <input
            type="tel"
            value={phoneNumber}
            onChange={handlePhoneChange}
            placeholder={`${'0'.repeat(selectedCountry.length)}`}
            className="flex-1 px-4 py-3 text-sm focus:outline-none"
          />
          {phoneNumber && (
            <div className="flex items-center px-4">
              <div className={`w-3 h-3 rounded-full ${isComplete ? 'bg-green-500' : 'bg-yellow-500'}`} />
            </div>
          )}
        </div>

        {showCountryList && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setShowCountryList(false)} />
            <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-hidden">
              <div className="p-2 border-b border-gray-200 bg-gray-50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={language === 'ar' ? 'بحث...' : 'Search country...'}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </div>
              <div className="overflow-y-auto max-h-64">
                {filteredCountries.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => handleCountrySelect(country)}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors text-left ${
                      selectedCountry.code === country.code ? 'bg-blue-100' : 'hover:bg-gray-50'
                    }`}
                  >
                    <FlagImage countryCode={country.code} className="w-6 h-4" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">{country.name}</div>
                      <div className="text-xs text-gray-500">{country.dialCode} • {country.length} digits</div>
                    </div>
                    {selectedCountry.code === country.code && (
                      <div className="w-3 h-3 rounded-full bg-blue-500" />
                    )}
                  </button>
                ))}
                {filteredCountries.length === 0 && (
                  <div className="px-4 py-6 text-sm text-gray-500 text-center">
                    {language === 'ar' ? 'لا توجد نتائج' : 'No results found'}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
      {phoneNumber && !isComplete && !error && (
        <p className="text-gray-500 text-xs mt-1">
          {language === 'ar' 
            ? `${selectedCountry.length - phoneNumber.length} رقم متبقي`
            : `${selectedCountry.length - phoneNumber.length} digits remaining`
          }
        </p>
      )}
      {isComplete && !error && (
        <p className="text-green-600 text-xs mt-1 flex items-center gap-1">
          <span className="w-3 h-3 flex items-center justify-center">✓</span>
          {language === 'ar' ? 'رقم صحيح' : 'Valid number'}
        </p>
      )}
    </div>
  );
};

// ✅ DATE OF BIRTH VALIDATION FUNCTION - TRANSLATED
const validateDateOfBirth = (dateString, language = 'en') => {
  // 1. Check if empty
  if (!dateString) {
    return language === 'ar' ? 'تاريخ الميلاد مطلوب.' : 'Date of birth is required.';
  }

  // 2. Check if valid date
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return language === 'ar' ? 'تاريخ الميلاد غير صحيح.' : 'Invalid date of birth.';
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize to start of day

  // 3. Check if in the future
  if (date >= today) {
    return language === 'ar' ? 'يجب أن يكون تاريخ الميلاد في الماضي.' : 'Date of birth must be in the past.';
  }

  // 4. Calculate age accurately
  let age = today.getFullYear() - date.getFullYear();
  const monthDiff = today.getMonth() - date.getMonth();
  const dayDiff = today.getDate() - date.getDate();
  
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age--;
  }

  // 5. Age constraints
  if (age < 18) {
    return language === 'ar' ? 'يجب أن يكون عمرك 18 عامًا على الأقل لهذا النوع من التأشيرة.' : 'You must be at least 18 years old for this visa type.';
  }
  if (age > 120) {
    return language === 'ar' ? 'تاريخ الميلاد غير صحيح.' : 'Invalid date of birth.';
  }

  return null; // Valid
};

const Step1 = ({ formData, handleInputChange, t, errors = {} }) => {
  const [showOptional, setShowOptional] = useState(false);
  // ✅ Local error state for dateOfBirth
  const [dateOfBirthError, setDateOfBirthError] = useState('');

  const requiredFields = [
    'fullName',
    'dateOfBirth',
    'presentNationality',
    'sex',
    'homeAddress',
    'homeTelephone'
  ];

  const isRequired = (field) => requiredFields.includes(field);

  const maritalStatusOptions = [
    { value: '', label: t.selectOption },
    { value: 'single', label: t.single },
    { value: 'married', label: t.married },
    { value: 'divorced', label: t.divorced },
    { value: 'widowed', label: t.widowed }
  ];

  const religionOptions = [
    { value: '', label: t.selectOption },
    { value: 'islam', label: t.islam },
    { value: 'christianity', label: t.christianity },
    { value: 'judaism', label: t.judaism },
    { value: 'hinduism', label: t.hinduism },
    { value: 'buddhism', label: t.buddhism },
    { value: 'other', label: t.other },
    { value: 'preferNotToSay', label: t.preferNotToSay }
  ];

  // Calculate min/max for date picker UI
  const today = new Date();
  const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
  const minDate = new Date(today.getFullYear() - 120, today.getMonth(), today.getDate());

  const handleTextInput = (e) => {
    const { name, value } = e.target;
    if (value === '' || /^[a-zA-Zء-ي\s\-']+$/.test(value)) {
      handleInputChange(e);
    }
  };

  // ✅ Updated date handler with validation
  const handleDateChange = (e) => {
    const { name, value } = e.target;
    handleInputChange(e); // Update parent state

    if (name === 'dateOfBirth') {
      // Determine language based on the translation object
      const language = t.fullName === 'الاسم الكامل' ? 'ar' : 'en';
      const error = validateDateOfBirth(value, language);
      setDateOfBirthError(error || '');
    }
  };

  const language = t.fullName === 'الاسم الكامل' ? 'ar' : 'en';

  // ✅ Use local error if exists, otherwise fallback to external
  const displayDateError = dateOfBirthError || errors.dateOfBirth;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        {/* Full Name */}
        <div className="mb-6">
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t.fullName} <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleTextInput}
            required={isRequired('fullName')}
            placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full legal name'}
            className={`w-full border rounded-lg px-4 py-3 text-sm transition-colors
              ${errors.fullName 
                ? 'border-red-500 bg-red-50' 
                : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200'}`}
          />
          {errors.fullName && (
            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Date of Birth & Place of Birth */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1.5">
              {t.dateOfBirth} <span className="text-red-500">*</span>
            </label>
            <input
              id="dateOfBirth"
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleDateChange}
              required={isRequired('dateOfBirth')}
              max={maxDate.toISOString().split('T')[0]}
              min={minDate.toISOString().split('T')[0]}
              className={`w-full border rounded-lg px-4 py-3 text-sm transition-colors
                ${displayDateError 
                  ? 'border-red-500 bg-red-50' 
                  : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200'}`}
            />
            {displayDateError && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {displayDateError}
              </p>
            )}
            <p className="text-xs text-gray-500 mt-1">
              {language === 'ar' ? 'العمر: 18-120 سنة' : 'Age: 18-120 years'}
            </p>
          </div>

          <CountrySelector
            name="placeOfBirth"
            value={formData.placeOfBirth}
            onChange={handleInputChange}
            error={errors.placeOfBirth}
            required={false}
            label={t.placeOfBirth}
            language={language}
          />
        </div>

        {/* Present Nationality */}
        <div className="mb-6">
          <NationalitySelector
            name="presentNationality"
            value={formData.presentNationality}
            onChange={handleInputChange}
            error={errors.presentNationality}
            required={isRequired('presentNationality')}
            label={t.presentNationality}
            language={language}
          />
        </div>

        {/* Gender */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.sex} <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className={`flex items-center justify-center border rounded-lg p-4 cursor-pointer transition-all
              ${formData.sex === 'female' 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-blue-400'}`}>
              <input
                type="radio"
                name="sex"
                value="female"
                checked={formData.sex === 'female'}
                onChange={handleInputChange}
                required={isRequired('sex')}
                className="mr-2"
              />
              <span className="text-sm font-medium">{t.female}</span>
            </label>

            <label className={`flex items-center justify-center border rounded-lg p-4 cursor-pointer transition-all
              ${formData.sex === 'male' 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-blue-400'}`}>
              <input
                type="radio"
                name="sex"
                value="male"
                checked={formData.sex === 'male'}
                onChange={handleInputChange}
                className="mr-2"
              />
              <span className="text-sm font-medium">{t.male}</span>
            </label>
          </div>
          {errors.sex && (
            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.sex}
            </p>
          )}
        </div>

        {/* Mahram Fields */}
        {formData.sex === 'female' && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="text-sm font-medium text-blue-900 mb-3">
              {language === 'ar' ? 'معلومات المحرم (مطلوب)' : 'Guardian (Mahram) Information (Required)'}
            </p>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="mahramName" className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t.mahramName} <span className="text-red-500">*</span>
                </label>
                <input
                  id="mahramName"
                  type="text"
                  name="mahramName"
                  value={formData.mahramName}
                  onChange={handleTextInput}
                  required={formData.sex === 'female'}
                  placeholder={language === 'ar' ? 'اسم المحرم الكامل' : 'Full name of guardian'}
                  className={`w-full border rounded-lg px-4 py-3 text-sm transition-colors
                    ${errors.mahramName 
                      ? 'border-red-500 bg-red-50' 
                      : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200'}`}
                />
                {errors.mahramName && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.mahramName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="mahramRelationship" className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t.mahramRelationship} <span className="text-red-500">*</span>
                </label>
                <input
                  id="mahramRelationship"
                  type="text"
                  name="mahramRelationship"
                  value={formData.mahramRelationship}
                  onChange={handleTextInput}
                  required={formData.sex === 'female'}
                  placeholder={language === 'ar' ? 'مثال: أب، أخ، زوج' : 'e.g., Father, Brother, Husband'}
                  className={`w-full border rounded-lg px-4 py-3 text-sm transition-colors
                    ${errors.mahramRelationship 
                      ? 'border-red-500 bg-red-50' 
                      : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200'}`}
                />
                {errors.mahramRelationship && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.mahramRelationship}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Home Address */}
        <div className="mb-6">
          <label htmlFor="homeAddress" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t.homeAddress} <span className="text-red-500">*</span>
          </label>
          <textarea
            id="homeAddress"
            name="homeAddress"
            value={formData.homeAddress}
            onChange={handleInputChange}
            required={isRequired('homeAddress')}
            placeholder={language === 'ar' ? 'عنوان الشارع، المدينة، الرمز البريدي، الدولة' : 'Street Address, City, Postal Code, Country'}
            className={`w-full border rounded-lg px-4 py-3 text-sm resize-none transition-colors
              ${errors.homeAddress 
                ? 'border-red-500 bg-red-50' 
                : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200'}`}
            rows="3"
          />
          {errors.homeAddress && (
            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.homeAddress}
            </p>
          )}
        </div>

        {/* Home Telephone */}
        <div>
          <PhoneInput
            name="homeTelephone"
            value={formData.homeTelephone}
            onChange={handleInputChange}
            error={errors.homeTelephone}
            required={isRequired('homeTelephone')}
            label={t.homeTelephone}
            language={language}
          />
        </div>
      </div>

      {/* Optional Fields Section */}
      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
        <div className="pt-2 border-t border-gray-200">
          <button
            type="button"
            onClick={() => setShowOptional(!showOptional)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-gray-50 border border-gray-300 rounded-lg transition-colors"
          >
            <span className="text-sm font-medium text-gray-700">
              {showOptional 
                ? (language === 'ar' ? 'إخفاء المعلومات الاختيارية' : 'Hide Optional Information')
                : (language === 'ar' ? 'إضافة معلومات اختيارية' : 'Add Optional Information')
              }
            </span>
            <ChevronDown className={`w-5 h-5 text-gray-600 transition-transform ${showOptional ? 'rotate-180' : ''}`} />
          </button>

          {showOptional && (
            <div className="mt-6 space-y-6">
              <div>
                <label htmlFor="motherName" className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t.motherName}
                </label>
                <input
                  id="motherName"
                  type="text"
                  name="motherName"
                  value={formData.motherName}
                  onChange={handleTextInput}
                  placeholder={language === 'ar' ? 'اسم الأم الكامل' : "Mother's full name"}
                  className={`w-full border rounded-lg px-4 py-3 text-sm transition-colors
                    border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200`}
                />
              </div>

              <div>
                <NationalitySelector
                  name="previousNationality"
                  value={formData.previousNationality}
                  onChange={handleInputChange}
                  required={false}
                  label={t.previousNationality}
                  language={language}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="maritalStatus" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {t.maritalStatus}
                  </label>
                  <select
                    id="maritalStatus"
                    name="maritalStatus"
                    value={formData.maritalStatus}
                    onChange={handleInputChange}
                    className={`w-full border rounded-lg px-4 py-3 text-sm transition-colors
                      border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200`}
                  >
                    {maritalStatusOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="religion" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {t.religion}
                  </label>
                  <select
                    id="religion"
                    name="religion"
                    value={formData.religion}
                    onChange={handleInputChange}
                    className={`w-full border rounded-lg px-4 py-3 text-sm transition-colors
                      border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200`}
                  >
                    {religionOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="qualification" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {t.qualification}
                  </label>
                  <input
                    id="qualification"
                    type="text"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleTextInput}
                    placeholder={language === 'ar' ? 'المؤهل التعليمي' : 'Educational qualification'}
                    className={`w-full border rounded-lg px-4 py-3 text-sm transition-colors
                      border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200`}
                  />
                </div>

                <div>
                  <label htmlFor="profession" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {t.profession}
                  </label>
                  <input
                    id="profession"
                    type="text"
                    name="profession"
                    value={formData.profession}
                    onChange={handleTextInput}
                    placeholder={language === 'ar' ? 'المهنة الحالية' : 'Current occupation'}
                    className={`w-full border rounded-lg px-4 py-3 text-sm transition-colors
                      border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="businessAddress" className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t.businessAddress}
                </label>
                <textarea
                  id="businessAddress"
                  name="businessAddress"
                  value={formData.businessAddress}
                  onChange={handleInputChange}
                  placeholder={language === 'ar' ? 'عنوان العمل' : 'Business address'}
                  className={`w-full border rounded-lg px-4 py-3 text-sm resize-none transition-colors
                    border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200`}
                  rows="3"
                />
              </div>

              <div>
                <PhoneInput
                  name="businessTelephone"
                  value={formData.businessTelephone}
                  onChange={handleInputChange}
                  error={errors.businessTelephone}
                  required={false}
                  label={t.businessTelephone}
                  language={language}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Step1;