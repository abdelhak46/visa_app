import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const Step2 = ({ formData, handleInputChange, t, errors }) => {
  const [showOptional, setShowOptional] = useState(false);
  // ✅ Added local error state for passport issue date
  const [issueDateError, setIssueDateError] = useState('');

   // ✅ FIXED: Removed modeOfPayment from required fields (it's in optional section)
  const requiredFields = [
    'purposeOfTravel',
    'passportNo',
    'dateOfDeparture',
    'destination',
    'passportExpiry',
    'durationOfStay'
  ];

  const isRequired = (field) => requiredFields.includes(field);

  const travelPurposes = [
    { value: 'work', label: t.work },
    { value: 'transit', label: t.transit },
    { value: 'visit', label: t.visit },
    { value: 'umrah', label: t.umrah },
    { value: 'residence', label: t.residence },
    { value: 'hajj', label: t.hajj },
    { value: 'diplomacy', label: t.diplomacy }
  ];

  const destinations = [
    { value: '', label: t.selectOption },
    { value: 'riyadh', label: 'Riyadh' },
    { value: 'jeddah', label: 'Jeddah' },
    { value: 'makkah', label: 'Makkah' },
    { value: 'medina', label: 'Medina' },
    { value: 'dammam', label: 'Dammam' },
    { value: 'khobar', label: 'Khobar' },
    { value: 'tabuk', label: 'Tabuk' },
    { value: 'jubail', label: 'Jubail' },
    { value: 'abha', label: 'Abha' },
    { value: 'taif', label: 'Taif' },
    { value: 'buraidah', label: 'Buraidah' },
    { value: 'hail', label: 'Hail' },
    { value: 'najran', label: 'Najran' },
    { value: 'arar', label: 'Arar' },
    { value: 'jizan', label: 'Jizan' },
    { value: 'sakaka', label: 'Sakaka' },
    { value: 'qatif', label: 'Qatif' },
    { value: 'yanbu', label: 'Yanbu' },
    { value: 'bahra', label: 'Al Bahra' },
    { value: 'afif', label: 'Afif' }
  ];

  const paymentModes = [
    { value: '', label: t.selectOption },
    { value: 'free', label: t.free },
    { value: 'ticket', label: t.ticket },
    { value: 'cheque', label: t.cheque }
  ];

  const durationOptions = [
    { value: '', label: t.selectOption },
    { value: '1-7', label: t['1-7_days'] || '1-7 days' },
    { value: '8-14', label: t['8-14_days'] || '8-14 days' },
    { value: '15-30', label: t['15-30_days'] || '15-30 days' },
    { value: '31-60', label: t['31-60_days'] || '31-60 days' },
  ];

  const handleTextInput = (e) => {
    const { name, value } = e.target;
    if (value === '' || /^[a-zA-Zء-ي\s\-']+$/.test(value)) {
      handleInputChange(e);
    }
  };

  const handlePassportInput = (e) => {
    const { name, value } = e.target;
    if (value === '' || /^[a-zA-Z0-9]+$/.test(value)) {
      handleInputChange(e);
    }
  };

  const handleTicketInput = (e) => {
    const { name, value } = e.target;
    if (value === '' || /^[a-zA-Z0-9\-]+$/.test(value)) {
      handleInputChange(e);
    }
  };

  const language = t.fullName === 'الاسم الكامل' ? 'ar' : 'en';

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayString = today.toISOString().split('T')[0];
  
  const maxDepartureDate = new Date(today);
  maxDepartureDate.setFullYear(today.getFullYear() + 1);
  const maxDepartureDateString = maxDepartureDate.toISOString().split('T')[0];

  // ✅ NEW: Passport Issue Date Validation Function - TRANSLATED
  const validateIssueDate = (issueDate, expiryDate, departureDate) => {
    // 1. Check if empty
    if (!issueDate) {
      return language === 'ar' ? 'تاريخ الإصدار مطلوب.' : 'Date of issue is required.';
    }

    // 2. Check if valid date
    const issue = new Date(issueDate);
    if (isNaN(issue.getTime())) {
      return language === 'ar' ? 'تاريخ إصدار جواز السفر غير صحيح.' : 'Invalid passport issue date.';
    }
    issue.setHours(0, 0, 0, 0);

    // 3. Check if in future
    if (issue >= today) {
      return language === 'ar' ? 'لا يمكن أن يكون تاريخ الإصدار في المستقبل.' : 'Issue date cannot be in the future.';
    }

    // 4. Check if before expiry
    if (expiryDate) {
      const expiry = new Date(expiryDate);
      expiry.setHours(0, 0, 0, 0);
      if (issue >= expiry) {
        return language === 'ar' ? 'يجب أن يكون تاريخ الإصدار قبل تاريخ انتهاء الصلاحية.' : 'Issue date must be before the expiry date.';
      }
    }

    // 5. Check if within last 10 years
    const tenYearsAgo = new Date(today);
    tenYearsAgo.setFullYear(today.getFullYear() - 10);
    if (issue <= tenYearsAgo) {
      return language === 'ar' ? 'يجب أن يتم إصدار جواز السفر في آخر 10 سنوات.' : 'Passport must be issued within the last 10 years.';
    }

    // 6. Check if before departure
    if (departureDate) {
      const departure = new Date(departureDate);
      departure.setHours(0, 0, 0, 0);
      if (issue > departure) {
        return language === 'ar' ? 'يجب أن يتم إصدار جواز السفر قبل تاريخ مغادرتك.' : 'Passport must be issued before your departure date.';
      }
    }

    return ''; // Valid
  };

  // ✅ NEW: Handle issue date change with validation
  const handleIssueDateChange = (e) => {
    handleInputChange(e);
    // Determine language based on the translation object
    const language = t.fullName === 'الاسم الكامل' ? 'ar' : 'en';
    const error = validateIssueDate(
      e.target.value,
      formData.passportExpiry,
      formData.dateOfDeparture
    );
    setIssueDateError(error);
  };

  // ✅ Re-validate issue date when expiry or departure changes
  useEffect(() => {
    if (formData.dateOfIssueKingdom) {
      // Determine language based on the translation object
      const language = t.fullName === 'الاسم الكامل' ? 'ar' : 'en';
      const error = validateIssueDate(
        formData.dateOfIssueKingdom,
        formData.passportExpiry,
        formData.dateOfDeparture
      );
      setIssueDateError(error);
    }
  }, [formData.passportExpiry, formData.dateOfDeparture, t.fullName]);

  // Updated validation functions - TRANSLATED
  const validateDepartureDate = (departureDate) => {
  if (!departureDate) return { valid: true };

  // Parse as ISO or DD/MM/YYYY safely
  const depDate = new Date(departureDate);
  depDate.setHours(0, 0, 0, 0);

  const todayNorm = new Date(today);
  todayNorm.setHours(0, 0, 0, 0);

  const maxDepNorm = new Date(maxDepartureDate);
  maxDepNorm.setHours(0, 0, 0, 0);

  // 1. Must be in the future
  if (depDate <= todayNorm) {
    return { valid: false, reason: "future" };
  }

  // 2. Not more than 1 year from today
  if (depDate > maxDepNorm) {
    return { valid: false, reason: "one_year" };
  }

  return { valid: true };
};


  const validateExpiryDate = (expiryDate, departureDate) => {
    if (expiryDate) {
      const expDate = new Date(expiryDate);
      expDate.setHours(0, 0, 0, 0);
      
      if (expDate <= today) {
        return { valid: false, reason: 'expired' };
      }

      // ✅ NEW: Check if expiry date is more than 10 years from today
      const maxExpiryDate = new Date(today);
      maxExpiryDate.setFullYear(today.getFullYear() + 10);
      if (expDate > maxExpiryDate) {
        return { valid: false, reason: 'ten_years' };
      }
      
      if (departureDate) {
        const depDate = new Date(departureDate);
        depDate.setHours(0, 0, 0, 0);
        
        const minExpiryDate = new Date(depDate);
        minExpiryDate.setMonth(depDate.getMonth() + 6);
        minExpiryDate.setHours(0, 0, 0, 0);
        
        if (expDate < minExpiryDate) {
          return { valid: false, reason: 'insufficient_validity' };
        }
      }
      
      return { valid: true };
    }
    return { valid: true };
  };

  const departureValidation = validateDepartureDate(formData.dateOfDeparture);
  const expiryValidation = validateExpiryDate(
    formData.passportExpiry,
    formData.dateOfDeparture
  );

  // Display errors (prioritize local errors)
  const displayIssueError = issueDateError || errors.dateOfIssueKingdom;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        {/* Purpose of Travel */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t.purposeOfTravel} <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {travelPurposes.map(purpose => (
              <label 
                key={purpose.value} 
                className={`flex items-center justify-center border rounded-lg px-4 py-3 cursor-pointer transition
                  ${formData.purposeOfTravel === purpose.value 
                    ? 'border-blue-500 bg-blue-50 shadow-sm' 
                    : 'border-gray-300 hover:border-blue-400'}`}
              >
                <input
                  type="radio"
                  name="purposeOfTravel"
                  value={purpose.value}
                  checked={formData.purposeOfTravel === purpose.value}
                  onChange={handleInputChange}
                  required={isRequired('purposeOfTravel')}
                  className="sr-only"
                />
                <span className={`text-sm font-medium ${formData.purposeOfTravel === purpose.value ? 'text-blue-700' : 'text-gray-700'}`}>
                  {purpose.label}
                </span>
              </label>
            ))}
          </div>
          {errors.purposeOfTravel && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.purposeOfTravel}
            </p>
          )}
        </div>

        {/* Passport Number */}
        <div className="mb-6">
          <label htmlFor="passportNo" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t.passportNo} <span className="text-red-500">*</span>
          </label>
          <input
            id="passportNo"
            type="text"
            name="passportNo"
            value={formData.passportNo}
            onChange={handlePassportInput}
            required={isRequired('passportNo')}
            placeholder={language === 'ar' ? 'A12345678' : 'A12345678'}
            className={`w-full border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 font-mono uppercase tracking-wider
              transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
              ${errors.passportNo ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-blue-400'}`}
          />
          {errors.passportNo && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.passportNo}
            </p>
          )}
        </div>

        {/* Date of Departure */}
        <div className="mb-6">
          <label htmlFor="dateOfDeparture" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t.dateOfDeparture} <span className="text-red-500">*</span>
          </label>
          <input
            id="dateOfDeparture"
            type="date"
            name="dateOfDeparture"
            value={formData.dateOfDeparture}
            onChange={handleInputChange}
            required={isRequired('dateOfDeparture')}
            min={todayString}
            max={maxDepartureDateString}
            className={`w-full border rounded-lg px-4 py-3 text-gray-900
              transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
              ${errors.dateOfDeparture || !departureValidation.valid 
                ? 'border-red-500 bg-red-50' 
                : 'border-gray-300 hover:border-blue-400'}`}
          />
          {errors.dateOfDeparture && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.dateOfDeparture}
            </p>
          )}
          {!departureValidation.valid && formData.dateOfDeparture && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {departureValidation.reason === 'future'
                ? (language === 'ar' ? 'يجب أن يكون تاريخ المغادرة في المستقبل.' : 'Date of departure must be in the future.')
                : (language === 'ar' ? 'لا يمكن أن يكون تاريخ المغادرة أكثر من سنة واحدة من اليوم.' : 'Date of departure cannot be more than 1 year from today.')
              }
            </p>
          )}
        </div>

        {/* Destination */}
        <div className="mb-6">
          <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t.destination} <span className="text-red-500">*</span>
          </label>
          <select
            id="destination"
            name="destination"
            value={formData.destination}
            onChange={handleInputChange}
            required={isRequired('destination')}
            className={`w-full border rounded-lg px-4 py-3 text-gray-900 bg-white
              transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
              ${errors.destination ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-blue-400'}`}
          >
            {destinations.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          {errors.destination && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.destination}
            </p>
          )}
        </div>

        {/* Date of Passport's Expiry */}
        <div className="mb-6">
          <label htmlFor="passportExpiry" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t.passportExpiry} <span className="text-red-500">*</span>
          </label>
          <input
            id="passportExpiry"
            type="date"
            name="passportExpiry"
            value={formData.passportExpiry}
            onChange={handleInputChange}
            required={isRequired('passportExpiry')}
            min={todayString}
            className={`w-full border rounded-lg px-4 py-3 text-gray-900
              transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
              ${errors.passportExpiry || !expiryValidation.valid
                ? 'border-red-500 bg-red-50' 
                : 'border-gray-300 hover:border-blue-400'}`}
          />
          {errors.passportExpiry && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.passportExpiry}
            </p>
          )}
          {!expiryValidation.valid && formData.passportExpiry && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {expiryValidation.reason === 'expired'
                ? (language === 'ar' ? 'جواز السفر منتهي الصلاحية.' : 'Passport is expired.')
                : expiryValidation.reason === 'ten_years'
                  ? (language === 'ar' ? 'لا يمكن أن يكون جواز السفر سارياً لأكثر من 10 سنوات.' : 'Your passport cannot be valid for more than 10 years.')
                  : (language === 'ar' ? 'يجب أن يكون جواز السفر سارياً على الأقل 6 أشهر بعد مغادرتك.' : 'Passport must be valid at least 6 months after your departure.')
              }
            </p>
          )}
        </div>

        {/* Duration of Stay */}
        <div>
          <label htmlFor="durationOfStay" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t.durationOfStay} <span className="text-red-500">*</span>
          </label>
          <select
            id="durationOfStay"
            name="durationOfStay"
            value={formData.durationOfStay}
            onChange={handleInputChange}
            required={isRequired('durationOfStay')}
            className={`w-full border rounded-lg px-4 py-3 text-gray-900 bg-white
              transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
              ${errors.durationOfStay ? 'border-red-500 bg-red-50' : 'border-gray-300 hover:border-blue-400'}`}
          >
            {durationOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          {errors.durationOfStay && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.durationOfStay}
            </p>
          )}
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
            {showOptional ? (
              <ChevronUp className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600" />
            )}
          </button>

          <div 
            className={`transition-all duration-300 ease-in-out overflow-hidden mt-4 ${
              showOptional ? 'max-h-[1500px] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="space-y-6">
              {/* Place of Issue & Date Passport Issued */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="placeOfIssue" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {t.placeOfIssue}
                  </label>
                  <input
                    required={false} // ✅ Changed to false
                    id="placeOfIssue"
                    type="text"
                    name="placeOfIssue"
                    value={formData.placeOfIssue}
                    onChange={handleTextInput}
                    placeholder={language === 'ar' ? 'المدينة، الدولة' : 'City, Country'}
                    className={`w-full border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400
                      transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                      border-gray-300 hover:border-blue-400`}
                  />
                </div>

                <div>
                  <label htmlFor="dateOfIssueKingdom" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {t.dateOfIssueKingdom} {/* Removed asterisk */}
                  </label>
                  <input
                    id="dateOfIssueKingdom"
                    type="date"
                    name="dateOfIssueKingdom"
                    value={formData.dateOfIssueKingdom}
                    onChange={handleIssueDateChange}
                    required={false} // ✅ Changed to false
                    max={todayString}
                    className={`w-full border rounded-lg px-4 py-3 text-gray-900
                      transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                      ${displayIssueError
                        ? 'border-red-500 bg-red-50' 
                        : 'border-gray-300 hover:border-blue-400'}`}
                  />
                  {displayIssueError && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {displayIssueError}
                    </p>
                  )}
                </div>
              </div>

              {/* Mode of Payment */}
              <div>
                <label htmlFor="modeOfPayment" className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t.modeOfPayment}
                </label>
                <select
                  id="modeOfPayment"
                  name="modeOfPayment"
                  value={formData.modeOfPayment}
                  onChange={handleInputChange}
                  className={`w-full border rounded-lg px-4 py-3 text-gray-900 bg-white
                    transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                    border-gray-300 hover:border-blue-400`}
                >
                  {paymentModes.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              {/* Ticket/Cheque Number */}
              {(formData.modeOfPayment === 'ticket' || formData.modeOfPayment === 'cheque') && (
                <div>
                  <label htmlFor="ticketNo" className="block text-sm font-medium text-gray-700 mb-1.5">
                    {formData.modeOfPayment === 'cheque' ? t.chequeNo : t.ticketNo}
                  </label>
                  <input
                    id="ticketNo"
                    type="text"
                    name="ticketNo"
                    value={formData.ticketNo}
                    onChange={handleTicketInput}
                    placeholder={formData.modeOfPayment === 'cheque' 
                      ? (language === 'ar' ? 'CHQ123456' : 'CHQ123456') 
                      : (language === 'ar' ? 'TK123456789' : 'TK123456789')}
                    className={`w-full border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400
                      transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                      border-gray-300 hover:border-blue-400`}
                  />
                </div>
              )}

              {/* Carrier Name */}
              <div>
                <label htmlFor="carrierName" className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t.carrierName}
                </label>
                <input
                  id="carrierName"
                  type="text"
                  name="carrierName"
                  value={formData.carrierName}
                  onChange={handleTextInput}
                  placeholder={language === 'ar' ? 'مثال: الخطوط السعودية، طيران الإمارات' : 'e.g., Saudia Airlines, Emirates'}
                  className={`w-full border rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400
                    transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200
                    border-gray-300 hover:border-blue-400`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step2;