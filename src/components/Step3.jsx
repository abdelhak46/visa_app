import React from 'react';
import { X, FileCheck, AlertCircle, UserPlus, Calendar, Users } from 'lucide-react';

const Step3 = ({ formData, handleInputChange, handleDependentChange, addDependent, removeDependent, t, errors }) => {
  // Handle text input - only letters, spaces, hyphens, apostrophes
  const handleTextInput = (e) => {
    const { name, value } = e.target;
    if (value === '' || /^[a-zA-Zء-ي\s\-']+$/.test(value)) {
      handleInputChange(e);
    }
  };

  // Handle dependent text fields
  const handleDependentTextInput = (index, field, value) => {
    if (value === '' || /^[a-zA-Zء-ي\s\-']+$/.test(value)) {
      handleDependentChange(index, field, value);
    }
  };

  // Calculate age from date of birth
  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return null;
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Validate date of birth
  const validateDateOfBirth = (date) => {
    if (!date) return null;
    const birthDate = new Date(date);
    const today = new Date();
    const age = calculateAge(date);
    
    if (birthDate > today) {
      return language === 'ar' ? 'التاريخ لا يمكن أن يكون في المستقبل' : 'Date cannot be in the future';
    }
    if (age > 120) {
      return language === 'ar' ? 'يرجى التحقق من التاريخ المدخل' : 'Please check the entered date';
    }
    return null;
  };

  const language = t.fullName === 'الاسم الكامل' ? 'ar' : 'en';

  // Relationship options
  const relationshipOptions = language === 'ar' ? [
    { value: 'spouse', label: 'الزوج/الزوجة' },
    { value: 'son', label: 'ابن' },
    { value: 'daughter', label: 'ابنة' },
    { value: 'father', label: 'أب' },
    { value: 'mother', label: 'أم' },
    { value: 'brother', label: 'أخ' },
    { value: 'sister', label: 'أخت' },
    { value: 'grandfather', label: 'جد' },
    { value: 'grandmother', label: 'جدة' },
    { value: 'grandson', label: 'حفيد' },
    { value: 'granddaughter', label: 'حفيدة' },
    { value: 'other', label: 'أخرى' }
  ] : [
    { value: 'spouse', label: 'Spouse' },
    { value: 'son', label: 'Son' },
    { value: 'daughter', label: 'Daughter' },
    { value: 'father', label: 'Father' },
    { value: 'mother', label: 'Mother' },
    { value: 'brother', label: 'Brother' },
    { value: 'sister', label: 'Sister' },
    { value: 'grandfather', label: 'Grandfather' },
    { value: 'grandmother', label: 'Grandmother' },
    { value: 'grandson', label: 'Grandson' },
    { value: 'granddaughter', label: 'Granddaughter' },
    { value: 'other', label: 'Other' }
  ];

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Traveling Dependents Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-blue-600" />
          <label className="block text-sm font-medium text-gray-700">
            {t.dependentsTravel || 'Traveling Dependents'}
          </label>
        </div>
        
        {formData.dependents && formData.dependents.length === 0 && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-blue-800 font-medium flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              {t.noDependentsMessage || "No dependents added yet. Click below to add."}
            </p>
          </div>
        )}
        
        <div className="space-y-5">
          {formData.dependents && formData.dependents.map((dep, index) => {
            const age = calculateAge(dep.dateOfBirth);
            const dobError = validateDateOfBirth(dep.dateOfBirth);
            
            return (
              <div key={index} className="border border-gray-300 rounded-xl p-5 bg-gradient-to-br from-gray-50 to-white relative shadow-sm hover:shadow-md transition-shadow">
                <button
                  type="button"
                  onClick={() => removeDependent && removeDependent(index)}
                  className="absolute top-3 right-3 p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all hover:scale-110"
                  aria-label="Remove dependent"
                >
                  <X className="w-4 h-4" />
                </button>
                
                <div className="mb-3 pr-8">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {language === 'ar' ? `المرافق ${index + 1}` : `Dependent ${index + 1}`}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pr-2">
                  {/* Full Name */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {t.fullName || "Full Name"} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder={language === 'ar' ? 'أدخل الاسم الكامل' : 'Enter full name'}
                      value={dep.fullName}
                      onChange={(e) => handleDependentTextInput(index, 'fullName', e.target.value)}
                      className={`w-full border rounded-lg px-4 py-3 text-sm transition-all
                        ${!dep.fullName && errors[`dependent_${index}_fullName`]
                          ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-200'
                          : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:ring-blue-200'
                        } focus:outline-none focus:ring-2`}
                    />
                    {!dep.fullName && errors[`dependent_${index}_fullName`] && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors[`dependent_${index}_fullName`]}
                      </p>
                    )}
                  </div>
                  
                  {/* Relationship */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {t.relationshipLabel || "Relationship"} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={dep.relationship}
                        onChange={(e) => handleDependentChange(index, 'relationship', e.target.value)}
                        className={`w-full border rounded-lg px-4 py-3 text-sm transition-all appearance-none
                          ${!dep.relationship && errors[`dependent_${index}_relationship`]
                            ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-200'
                            : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:ring-blue-200'
                          } focus:outline-none focus:ring-2 bg-white`}
                      >
                        <option value="">{t.selectOption || "Select relationship..."}</option>
                        {relationshipOptions.map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                    {!dep.relationship && errors[`dependent_${index}_relationship`] && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors[`dependent_${index}_relationship`]}
                      </p>
                    )}
                  </div>
                  
                  {/* Gender */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {t.sexLabel || "Gender"} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={dep.sex}
                        onChange={(e) => handleDependentChange(index, 'sex', e.target.value)}
                        className={`w-full border rounded-lg px-4 py-3 text-sm transition-all appearance-none
                          ${!dep.sex && errors[`dependent_${index}_sex`]
                            ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-200'
                            : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:ring-blue-200'
                          } focus:outline-none focus:ring-2 bg-white`}
                      >
                        <option value="">{t.selectOption || "Select gender..."}</option>
                        <option value="male">{t.male || "Male"}</option>
                        <option value="female">{t.female || "Female"}</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                    {!dep.sex && errors[`dependent_${index}_sex`] && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors[`dependent_${index}_sex`]}
                      </p>
                    )}
                  </div>
                  
                  {/* Date of Birth */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {t.dateOfBirth || "Date of Birth"} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      <input
                        type="date"
                        value={dep.dateOfBirth}
                        onChange={(e) => handleDependentChange(index, 'dateOfBirth', e.target.value)}
                        max={new Date().toISOString().split('T')[0]}
                        min={new Date(new Date().setFullYear(new Date().getFullYear() - 120)).toISOString().split('T')[0]}
                        className={`w-full border rounded-lg pl-10 pr-4 py-3 text-sm transition-all
                          ${(dobError || (!dep.dateOfBirth && errors[`dependent_${index}_dateOfBirth`]))
                            ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-200'
                            : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:ring-blue-200'
                          } focus:outline-none focus:ring-2`}
                      />
                    </div>
                    {age !== null && !dobError && (
                      <p className="text-green-600 text-xs mt-1 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {language === 'ar' ? `العمر: ${age} سنة` : `Age: ${age} years`}
                      </p>
                    )}
                    {dobError && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {dobError}
                      </p>
                    )}
                    {!dep.dateOfBirth && errors[`dependent_${index}_dateOfBirth`] && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors[`dependent_${index}_dateOfBirth`]}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <button
          type="button"
          onClick={addDependent}
          className="mt-5 inline-flex items-center gap-2 px-5 py-3 border-2 border-dashed border-blue-300 rounded-lg text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 hover:border-blue-400 transition-all"
        >
          <UserPlus className="w-4 h-4" />
          {t.addDependent || "Add Dependent"}
        </button>
      </div>

      {/* Company Name / Sponsor */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.companyName || 'Company Name / Sponsor'} 
          <span className="text-gray-500 font-normal ml-2">({t.optionalInfo || 'Optional'})</span>
        </label>
        <textarea
          id="companyName"
          name="companyName"
          value={formData.companyName}
          onChange={handleInputChange}
          placeholder={language === 'ar' ? 'مثال: شركة ABC التجارية، الرياض' : 'e.g., ABC Trading Co., Riyadh'}
          className={`w-full border rounded-lg px-4 py-3 text-sm resize-none transition-all
            ${errors.companyName 
              ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-200' 
              : 'border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:ring-blue-200'
            } focus:outline-none focus:ring-2`}
          rows="3"
        />
        {errors.companyName && (
          <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {errors.companyName}
          </p>
        )}
      </div>

      {/* Information Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-5 shadow-sm">
        <p className="text-sm font-semibold text-blue-900 flex items-center gap-2 mb-2">
          <FileCheck className="w-5 h-5 text-blue-700" />
          {language === 'ar' ? 'الخطوة التالية' : 'Next Step'}
        </p>
        <p className="text-sm text-blue-800 leading-relaxed">
          {language === 'ar' 
            ? 'ستتمكن من مراجعة جميع المعلومات قبل إرسال الطلب في الخطوة التالية.'
            : 'You will be able to review all your information before submitting in the next step.'}
        </p>
      </div>
    </div>
  );
};

export default Step3;