import React, { useState } from 'react';
import { Check, ChevronRight, User, Plane, FileCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Step1 from '../components/Step1';
import Step2 from '../components/Step2';
import Step3 from '../components/Step3';

// Import countries array for validation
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

const Evisa = () => {
  const { language } = useLanguage();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Information (Step 1)
    fullName: '',
    motherName: '',
    dateOfBirth: '',
    placeOfBirth: '',
    previousNationality: '',
    presentNationality: '',
    sex: '',
    mahramName: '',
    mahramRelationship: '',
    maritalStatus: '',
    religion: '',
    qualification: '',
    profession: '',
    homeAddress: '',
    homeTelephone: '',
    businessAddress: '',
    businessTelephone: '',
    // Travel Information (Step 2)
    purposeOfTravel: '',
    placeOfIssue: '',
    dateOfIssueKingdom: '',
    passportNo: '',
    passportExpiry: '',
    dateOfDeparture: '',
    durationOfStay: '',
    modeOfPayment: '',
    ticketNo: '',
    destination: '',
    carrierName: '',
    // Additional Information (Step 3)
    dependents: [],
    companyName: ''
  });

  const translations = {
    en: {
      title: 'EMBASSY OF SAUDI ARABIA',
      subtitle: 'CONSULAR SECTION',
      step1Title: 'Personal Information',
      step2Title: 'Travel Information',
      step3Title: 'Additional Information',
      fullName: 'Full Name',
      motherName: "Mother's Name",
      dateOfBirth: 'Date of Birth',
      placeOfBirth: 'Place of Birth',
      previousNationality: 'Previous Nationality',
      presentNationality: 'Present Nationality',
      sex: 'Gender',
      female: 'Female',
      male: 'Male',
      mahramName: 'Guardian (Mahram) Name',
      mahramRelationship: 'Relationship to Guardian',
      maritalStatus: 'Marital Status',
      religion: 'Religion',
      qualification: 'Qualification',
      profession: 'Profession',
      homeAddress: 'Home Address',
      homeTelephone: 'Home Telephone Number',
      businessAddress: 'Business Address',
      businessTelephone: 'Business Telephone Number',
      purposeOfTravel: 'Purpose of Travel',
      work: 'Work',
      transit: 'Transit',
      visit: 'Visit',
      tourism: 'Tourism',
      umrah: 'Umrah',
      hajj: 'Hajj',
      residence: 'Residence',
      diplomacy: 'Diplomacy',
      other: 'Other',
      placeOfIssue: 'Place of Issue',
      dateOfIssueKingdom: 'Date Passport Issued',
      passportNo: 'Passport Number',
      passportExpiry: "Date of Passport's Expiry",
      durationOfStay: 'Duration of Stay',
      dateOfDeparture: 'Date of Departure',
      modeOfPayment: 'Mode of Payment',
      free: 'Free',
      ticket: 'Ticket',
      cheque: 'Cheque',
      ticketNo: 'Ticket Number',
      chequeNo: 'Cheque Number',
      carrierName: "Carrier's Name",
      destination: 'Destination',
      dependentsTravel: 'Traveling Dependents',
      relationshipLabel: 'Relationship',
      dateOfBirthLabel: 'Date of Birth',
      sexLabel: 'Gender',
      companyName: 'Company Name / Sponsor',
      next: 'Next',
      previous: 'Previous',
      submit: 'Submit Application',
      submitting: 'Submitting...',
      requiredField: 'This field is required',
      selectOption: 'Select...',
      addDependent: 'Add Dependent',
      noDependentsMessage: 'No dependents added yet. Click below to add.',
      applicationSubmitted: 'Application Submitted Successfully!',
      applicationReceived: 'Thank you for your visa application. We will process it shortly.',
      continue: 'Go to Home',
      single: 'Single',
      married: 'Married',
      divorced: 'Divorced',
      widowed: 'Widowed',
      islam: 'Islam',
      christianity: 'Christianity',
      judaism: 'Judaism',
      hinduism: 'Hinduism',
      buddhism: 'Buddhism',
      preferNotToSay: 'Prefer not to say',
      optionalInfo: 'Optional',
      reviewTitle: 'Review Your Application',
      reviewSubtitle: 'Please review all information carefully before submitting',
      editButton: 'Edit',
      personalInfoSection: 'Personal Information',
      travelInfoSection: 'Travel Information',
      additionalInfoSection: 'Additional Information',
      backToReview: 'Back to Review'
    },
    ar: {
      title: 'سفارة المملكة العربية السعودية',
      subtitle: 'القسم القنصلي',
      step1Title: 'المعلومات الشخصية',
      step2Title: 'معلومات السفر',
      step3Title: 'معلومات إضافية',
      fullName: 'الاسم الكامل',
      motherName: 'اسم الأم',
      dateOfBirth: 'تاريخ الميلاد',
      placeOfBirth: 'مكان الولادة',
      previousNationality: 'الجنسية السابقة',
      presentNationality: 'الجنسية الحالية',
      sex: 'الجنس',
      female: 'أنثى',
      male: 'ذكر',
      mahramName: 'اسم المحرم',
      mahramRelationship: 'العلاقة بالمحرم',
      maritalStatus: 'الحالة الاجتماعية',
      religion: 'الديانة',
      qualification: 'المؤهل العلمي',
      profession: 'المهنة',
      homeAddress: 'عنوان المنزل',
      homeTelephone: 'رقم هاتف المنزل',
      businessAddress: 'عنوان العمل',
      businessTelephone: 'رقم هاتف العمل',
      purposeOfTravel: 'الغرض من السفر',
      work: 'عمل',
      transit: 'عبور',
      visit: 'زيارة',
      tourism: 'سياحة',
      umrah: 'عمرة',
      residence: 'إقامة',
      hajj: 'حج',
      diplomacy: 'دبلوماسية',
      other: 'أخرى',
      placeOfIssue: 'مكان الإصدار',
      dateOfIssueKingdom: 'تاريخ إصدار الجواز',
      passportNo: 'رقم الجواز',
      passportExpiry: 'تاريخ انتهاء الجواز',
      durationOfStay: 'مدة الإقامة',
      dateOfDeparture: 'تاريخ المغادرة',
      modeOfPayment: 'طريقة الدفع',
      free: 'مجاني',
      ticket: 'تذكرة',
      cheque: 'شيك',
      ticketNo: 'رقم التذكرة',
      chequeNo: 'رقم الشيك',
      carrierName: 'اسم شركة الطيران',
      destination: 'جهة الوصول',
      dependentsTravel: 'المرافقون',
      relationshipLabel: 'نوع الصلة',
      dateOfBirthLabel: 'تاريخ الميلاد',
      sexLabel: 'الجنس',
      companyName: 'اسم الشركة / الكفيل',
      next: 'التالي',
      previous: 'السابق',
      submit: 'إرسال الطلب',
      submitting: 'جاري الإرسال...',
      requiredField: 'هذا الحقل مطلوب',
      selectOption: 'اختر...',
      addDependent: 'إضافة مرافق',
      noDependentsMessage: 'لم تتم إضافة مرافقين. اضغط أدناه للإضافة.',
      applicationSubmitted: 'تم إرسال الطلب بنجاح!',
      applicationReceived: 'شكراً لتقديم طلب التأشيرة. سيتم معالجته قريباً.',
      continue: 'العودة للرئيسية',
      single: 'أعزب',
      married: 'متزوج',
      divorced: 'مطلق',
      widowed: 'أرمل',
      islam: 'الإسلام',
      christianity: 'المسيحية',
      judaism: 'اليهودية',
      hinduism: 'الهندوسية',
      buddhism: 'البوذية',
      preferNotToSay: 'أفضل عدم الإفصاح',
      optionalInfo: 'اختياري',
      reviewTitle: 'مراجعة الطلب',
      reviewSubtitle: 'يرجى مراجعة جميع المعلومات قبل الإرسال',
      editButton: 'تعديل',
      personalInfoSection: 'المعلومات الشخصية',
      travelInfoSection: 'معلومات السفر',
      additionalInfoSection: 'معلومات إضافية',
      backToReview: 'العودة للمراجعة'
    }
  };

  const t = translations[language];
  const isRTL = language === 'ar';

  // Add the validation function directly in the main component
  const validateDateOfBirth = (dateString, lang = 'en') => {
    if (!dateString) {
      return lang === 'ar' ? 'تاريخ الميلاد مطلوب.' : 'Date of birth is required.';
    }

    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return lang === 'ar' ? 'تاريخ الميلاد غير صحيح.' : 'Invalid date of birth.';
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (date >= today) {
      return lang === 'ar' ? 'يجب أن يكون تاريخ الميلاد في الماضي.' : 'Date of birth must be in the past.';
    }

    let age = today.getFullYear() - date.getFullYear();
    const monthDiff = today.getMonth() - date.getMonth();
    const dayDiff = today.getDate() - date.getDate();
    
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    if (age < 18) {
      return lang === 'ar' ? 'يجب أن يكون عمرك 18 عامًا على الأقل لهذا النوع من التأشيرة.' : 'You must be at least 18 years old for this visa type.';
    }
    if (age > 120) {
      return lang === 'ar' ? 'تاريخ الميلاد غير صحيح.' : 'Invalid date of birth.';
    }

    return null;
  };

  const validateStep1 = () => {
    const dateOfBirthError = validateDateOfBirth(formData.dateOfBirth, language);
    const newErrors = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = t.requiredField;
    if (dateOfBirthError) newErrors.dateOfBirth = dateOfBirthError;
    if (!formData.presentNationality.trim()) newErrors.presentNationality = t.requiredField;
    if (!formData.sex) newErrors.sex = t.requiredField;
    if (!formData.homeAddress.trim()) newErrors.homeAddress = t.requiredField;
    
    if (!formData.homeTelephone.trim()) {
      newErrors.homeTelephone = t.requiredField;
    } else {
      const country = countries.find(c => formData.homeTelephone.startsWith(c.dialCode));
      if (country) {
        const phoneDigits = formData.homeTelephone.substring(country.dialCode.length);
        if (phoneDigits.length !== country.length) {
          newErrors.homeTelephone = language === 'ar' 
            ? `يجب أن يحتوي الرقم على ${country.length} أرقام`
            : `Phone number must be ${country.length} digits`;
        }
      } else {
        newErrors.homeTelephone = language === 'ar' ? 'رقم هاتف غير صحيح' : 'Invalid phone number';
      }
    }
    
    if (formData.businessTelephone && formData.businessTelephone.trim()) {
      const country = countries.find(c => formData.businessTelephone.startsWith(c.dialCode));
      if (country) {
        const phoneDigits = formData.businessTelephone.substring(country.dialCode.length);
        if (phoneDigits.length !== country.length) {
          newErrors.businessTelephone = language === 'ar' 
            ? `يجب أن يحتوي الرقم على ${country.length} أرقام`
            : `Phone number must be ${country.length} digits`;
        }
      } else {
        newErrors.businessTelephone = language === 'ar' ? 'رقم هاتف غير صحيح' : 'Invalid phone number';
      }
    }
    
    if (formData.sex === 'female') {
      if (!formData.mahramName.trim()) newErrors.mahramName = t.requiredField;
      if (!formData.mahramRelationship.trim()) newErrors.mahramRelationship = t.requiredField;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    const normalizeDate = (dateString) => {
      const date = new Date(dateString);
      date.setHours(0, 0, 0, 0);
      return date;
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!formData.purposeOfTravel || formData.purposeOfTravel.trim() === '') {
      newErrors.purposeOfTravel = t.requiredField;
    }

    if (!formData.passportNo || formData.passportNo.trim() === '') {
      newErrors.passportNo = t.requiredField;
    } else if (formData.passportNo.trim().length < 6) {
      newErrors.passportNo = language === 'ar' 
        ? 'رقم جواز السفر يجب أن يكون 6 أحرف على الأقل.'
        : 'Passport number must be at least 6 characters.';
    }

    if (!formData.dateOfDeparture || formData.dateOfDeparture.trim() === '') {
      newErrors.dateOfDeparture = t.requiredField;
    } else {
      const departureDate = normalizeDate(formData.dateOfDeparture);
      
      if (isNaN(departureDate.getTime())) {
        newErrors.dateOfDeparture = language === 'ar' 
          ? 'تاريخ المغادرة غير صحيح.' 
          : 'Invalid departure date.';
      } else if (departureDate <= today) {
        newErrors.dateOfDeparture = language === 'ar' 
          ? 'يجب أن يكون تاريخ المغادرة في المستقبل.' 
          : 'Date of departure must be in the future.';
      } else {
        const maxDepartureDate = new Date(today);
        maxDepartureDate.setFullYear(today.getFullYear() + 1);
        if (departureDate > maxDepartureDate) {
          newErrors.dateOfDeparture = language === 'ar' 
            ? 'لا يمكن أن يكون تاريخ المغادرة أكثر من سنة واحدة من اليوم.' 
            : 'Date of departure cannot be more than 1 year from today.';
        }
      }
    }

    if (!formData.destination || formData.destination.trim() === '') {
      newErrors.destination = t.requiredField;
    }

    if (!formData.passportExpiry || formData.passportExpiry.trim() === '') {
      newErrors.passportExpiry = t.requiredField;
    } else {
      const expiryDate = normalizeDate(formData.passportExpiry);
      
      if (isNaN(expiryDate.getTime())) {
        newErrors.passportExpiry = language === 'ar' 
          ? 'تاريخ انتهاء الجواز غير صحيح.' 
          : 'Invalid passport expiry date.';
      } else if (expiryDate <= today) {
        newErrors.passportExpiry = language === 'ar' 
          ? 'جواز السفر منتهي الصلاحية.' 
          : 'Passport is expired.';
      } else {
        const maxExpiryDate = new Date(today);
        maxExpiryDate.setFullYear(today.getFullYear() + 10);
        if (expiryDate > maxExpiryDate) {
          newErrors.passportExpiry = language === 'ar' 
            ? 'لا يمكن أن يكون جواز السفر سارياً لأكثر من 10 سنوات.' 
            : 'Passport cannot be valid for more than 10 years.';
        }
        
        if (formData.dateOfDeparture && formData.dateOfDeparture.trim() !== '') {
          const departureDate = normalizeDate(formData.dateOfDeparture);
          if (!isNaN(departureDate.getTime())) {
            const minExpiryDate = new Date(departureDate);
            minExpiryDate.setMonth(departureDate.getMonth() + 6);
            
            if (expiryDate < minExpiryDate) {
              newErrors.passportExpiry = language === 'ar' 
                ? 'يجب أن يكون جواز السفر سارياً على الأقل 6 أشهر بعد مغادرتك.' 
                : 'Passport must be valid at least 6 months after your departure.';
            }
          }
        }
      }
    }

    if (!formData.durationOfStay || formData.durationOfStay === '') {
      newErrors.durationOfStay = t.requiredField;
    }

    if (formData.dateOfIssueKingdom && formData.dateOfIssueKingdom.trim() !== '') {
      const issueDate = normalizeDate(formData.dateOfIssueKingdom);
      
      if (isNaN(issueDate.getTime())) {
        newErrors.dateOfIssueKingdom = language === 'ar' 
          ? 'تاريخ إصدار الجواز غير صحيح.' 
          : 'Invalid passport issue date.';
      } else {
        if (issueDate >= today) {
          newErrors.dateOfIssueKingdom = language === 'ar' 
            ? 'لا يمكن أن يكون تاريخ الإصدار في المستقبل.' 
            : 'Issue date cannot be in the future.';
        }
        
        const tenYearsAgo = new Date(today);
        tenYearsAgo.setFullYear(today.getFullYear() - 10);
        if (issueDate <= tenYearsAgo) {
          newErrors.dateOfIssueKingdom = language === 'ar' 
            ? 'يجب أن يتم إصدار جواز السفر في آخر 10 سنوات.' 
            : 'Passport must be issued within the last 10 years.';
        }
        
        if (formData.passportExpiry && formData.passportExpiry.trim() !== '') {
          const expiryDate = normalizeDate(formData.passportExpiry);
          if (!isNaN(expiryDate.getTime()) && issueDate >= expiryDate) {
            newErrors.dateOfIssueKingdom = language === 'ar' 
              ? 'يجب أن يكون تاريخ الإصدار قبل تاريخ انتهاء الصلاحية.' 
              : 'Issue date must be before expiry date.';
          }
        }
        
        if (formData.dateOfDeparture && formData.dateOfDeparture.trim() !== '') {
          const departureDate = normalizeDate(formData.dateOfDeparture);
          if (!isNaN(departureDate.getTime()) && issueDate > departureDate) {
            newErrors.dateOfIssueKingdom = language === 'ar' 
              ? 'يجب أن يتم إصدار جواز السفر قبل تاريخ مغادرتك.' 
              : 'Passport must be issued before your departure date.';
          }
        }
      }
    }

    if (formData.placeOfIssue && formData.placeOfIssue.trim() !== '' && formData.placeOfIssue.trim().length < 2) {
      newErrors.placeOfIssue = language === 'ar' 
        ? 'مكان الإصدار غير صحيح.' 
        : 'Invalid place of issue.';
    }

    if (formData.ticketNo && formData.ticketNo.trim() !== '' && formData.ticketNo.trim().length < 3) {
      newErrors.ticketNo = language === 'ar' 
        ? 'رقم التذكرة/الشيك غير صحيح.' 
        : 'Invalid ticket/cheque number.';
    }

    if (formData.carrierName && formData.carrierName.trim() !== '' && formData.carrierName.trim().length < 2) {
      newErrors.carrierName = language === 'ar' 
        ? 'اسم شركة الطيران غير صحيح.' 
        : 'Invalid carrier name.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ FIXED: Proper Step3 validation with dependent field checks
  const validateStep3 = () => {
    const newErrors = {};
    
    // Helper to normalize dates
    const normalizeDate = (dateString) => {
      const date = new Date(dateString);
      date.setHours(0, 0, 0, 0);
      return date;
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Validate each dependent if there are any
    if (formData.dependents && formData.dependents.length > 0) {
      formData.dependents.forEach((dep, index) => {
        // Validate full name
        if (!dep.fullName || dep.fullName.trim() === '') {
          newErrors[`dependent_${index}_fullName`] = language === 'ar' 
            ? 'الاسم الكامل مطلوب' 
            : 'Full name is required';
        }
        
        // Validate relationship
        if (!dep.relationship || dep.relationship === '') {
          newErrors[`dependent_${index}_relationship`] = language === 'ar'
            ? 'العلاقة مطلوبة'
            : 'Relationship is required';
        }
        
        // Validate date of birth
        if (!dep.dateOfBirth || dep.dateOfBirth.trim() === '') {
          newErrors[`dependent_${index}_dateOfBirth`] = language === 'ar'
            ? 'تاريخ الميلاد مطلوب'
            : 'Date of birth is required';
        } else {
          const birthDate = normalizeDate(dep.dateOfBirth);
          
          if (isNaN(birthDate.getTime())) {
            newErrors[`dependent_${index}_dateOfBirth`] = language === 'ar'
              ? 'تاريخ الميلاد غير صحيح'
              : 'Invalid date of birth';
          } else if (birthDate >= today) {
            newErrors[`dependent_${index}_dateOfBirth`] = language === 'ar'
              ? 'التاريخ لا يمكن أن يكون في المستقبل'
              : 'Date cannot be in the future';
          } else {
            // Validate age is reasonable (not more than 120 years)
            const age = today.getFullYear() - birthDate.getFullYear();
            if (age > 120) {
              newErrors[`dependent_${index}_dateOfBirth`] = language === 'ar'
                ? 'يرجى التحقق من التاريخ المدخل'
                : 'Please check the entered date';
            }
          }
        }
        
        // Validate gender
        if (!dep.sex || dep.sex === '') {
          newErrors[`dependent_${index}_sex`] = language === 'ar'
            ? 'الجنس مطلوب'
            : 'Gender is required';
        }
      });
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateReview = () => {
    return true;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleDependentChange = (index, field, value) => {
    const newDependents = [...formData.dependents];
    newDependents[index][field] = value;
    setFormData(prev => ({ ...prev, dependents: newDependents }));
    
    // Clear error for this specific field when user types
    const errorKey = `dependent_${index}_${field}`;
    if (errors[errorKey]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }
  };

  const addDependent = () => {
    setFormData(prev => ({
      ...prev,
      dependents: [...prev.dependents, { fullName: '', relationship: '', dateOfBirth: '', sex: '' }]
    }));
  };

  const removeDependent = (index) => {
    // Clear all errors for this dependent
    setErrors(prev => {
      const newErrors = { ...prev };
      ['fullName', 'relationship', 'dateOfBirth', 'sex'].forEach(field => {
        delete newErrors[`dependent_${index}_${field}`];
      });
      return newErrors;
    });
    
    setFormData(prev => ({
      ...prev,
      dependents: prev.dependents.filter((_, i) => i !== index)
    }));
  };

  const handleNext = () => {
    let isValid = false;
    if (step === 1) isValid = validateStep1();
    if (step === 2) isValid = validateStep2();
    if (step === 3) {
      isValid = validateStep3();
      if (isValid) {
        setShowReview(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    
    if (isValid) {
      setStep(step + 1);
      setErrors({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

// Replace your existing handleSubmit function with this:

const handleSubmit = async () => {
  if (!validateReview()) return;

  setLoading(true);
  try {
    // Send data to backend
    const response = await fetch('http://localhost:5000/api/visa-application', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        formData: {
          // Personal Information
          fullName: formData.fullName,
          motherName: formData.motherName || null,
          dateOfBirth: formData.dateOfBirth,
          placeOfBirth: formData.placeOfBirth || null,
          previousNationality: formData.previousNationality || null,
          presentNationality: formData.presentNationality,
          sex: formData.sex,
          mahramName: formData.mahramName || null,
          mahramRelationship: formData.mahramRelationship || null,
          maritalStatus: formData.maritalStatus || null,
          sect: null, // Add this field to your form if needed
          religion: formData.religion || null,
          qualification: formData.qualification || null,
          profession: formData.profession || null,
          homeAddress: formData.homeAddress,
          homeTelephone: formData.homeTelephone,
          businessAddress: formData.businessAddress || null,
          businessTelephone: formData.businessTelephone || null,
          
          // Travel Information
          purposeOfTravel: formData.purposeOfTravel,
          placeOfIssue: formData.placeOfIssue || null,
          dateOfIssueKingdom: formData.dateOfIssueKingdom || null,
          passportNo: formData.passportNo,
          passportExpiry: formData.passportExpiry,
          dateOfArrival: null, // Add this field to your form if needed
          dateOfDeparture: formData.dateOfDeparture,
          durationOfStay: formData.durationOfStay,
          modeOfPayment: formData.modeOfPayment || null,
          ticketNo: formData.ticketNo || null,
          carrierName: formData.carrierName || null,
          destination: formData.destination,
          
          // Additional Information
          companyName: formData.companyName || null,
          dependents: formData.dependents || [],
          
          // System fields
          signature: null, // Add signature field to your form if needed
          date: new Date().toISOString().split('T')[0] // Current date
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to submit application');
    }

    const result = await response.json();
    console.log('Application submitted successfully:', result);
    
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
  } catch (error) {
    console.error('Submission error:', error);
    alert(language === 'ar' 
      ? `خطأ: ${error.message || 'فشل في إرسال الطلب. يرجى المحاولة مرة أخرى.'}` 
      : `Error: ${error.message || 'Failed to submit application. Please try again.'}`
    );
  } finally {
    setLoading(false);
  }
};

  const handleEditStep = (stepNum) => {
    setShowReview(false);
    setStep(stepNum);
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isStepCompleted = (stepNum) => {
    if (stepNum === 1) {
      const baseComplete = formData.fullName && formData.dateOfBirth && formData.presentNationality && formData.sex && formData.homeAddress && formData.homeTelephone;
      if (baseComplete && formData.homeTelephone) {
        const country = countries.find(c => formData.homeTelephone.startsWith(c.dialCode));
        if (country) {
          const phoneDigits = formData.homeTelephone.substring(country.dialCode.length);
          if (phoneDigits.length !== country.length) {
            return false;
          }
        }
      }
      if (formData.sex === 'female') {
        return baseComplete && formData.mahramName && formData.mahramRelationship;
      }
      return baseComplete;
    }
    if (stepNum === 2) return formData.purposeOfTravel && formData.passportNo && formData.passportExpiry && formData.dateOfDeparture && formData.destination && formData.durationOfStay;
    if (stepNum === 3) return true;
    return false;
  };

  if (isSubmitted) {
    return (
      <div className={`min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-12 px-4 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="max-w-2xl mx-auto">
          <div className="bg-white shadow-2xl rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-white opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.2) 0%, transparent 50%)'
                }}></div>
              </div>
              <div className="relative">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full mb-6 shadow-xl">
                  <Check className="w-14 h-14 text-green-600" strokeWidth={3} />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-3">{t.applicationSubmitted}</h2>
                <div className="h-1 w-32 bg-white/30 mx-auto rounded-full"></div>
              </div>
            </div>

            <div className="p-8 md:p-12 text-center">
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                {t.applicationReceived}
              </p>
              
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-center gap-3 text-green-800 font-semibold">
                  <FileCheck className="w-5 h-5" />
                  <span>{language === 'ar' ? 'رقم الطلب' : 'Application ID'}: #{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                </div>
              </div>

              <button
                onClick={() => window.location.href = '/'}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-10 py-4 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                {t.continue}
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Review Page
  if (showReview) {
    return (
      <div className={`min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="max-w-5xl mx-auto">
          <div className="bg-white shadow-2xl rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 text-white p-8">
              <div className="text-center">
                <h1 className="text-2xl md:text-3xl font-bold">{t.reviewTitle}</h1>
                <p className="text-sm md:text-base mt-2 text-blue-50">{t.reviewSubtitle}</p>
              </div>
            </div>

            <div className="p-6 md:p-10">
              {/* Personal Information */}
              <div className="mb-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border-2 border-gray-200 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{t.personalInfoSection}</h3>
                  <button
                    onClick={() => handleEditStep(1)}
                    className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1 bg-blue-50 px-4 py-2 rounded-lg hover:bg-blue-100 transition-all"
                  >
                    {t.editButton}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div><span className="font-semibold text-gray-700">{t.fullName}:</span> <span className="text-gray-900">{formData.fullName}</span></div>
                  {formData.motherName && <div><span className="font-semibold text-gray-700">{t.motherName}:</span> <span className="text-gray-900">{formData.motherName}</span></div>}
                  <div><span className="font-semibold text-gray-700">{t.dateOfBirth}:</span> <span className="text-gray-900">{formData.dateOfBirth}</span></div>
                  {formData.placeOfBirth && <div><span className="font-semibold text-gray-700">{t.placeOfBirth}:</span> <span className="text-gray-900">{formData.placeOfBirth}</span></div>}
                  {formData.previousNationality && <div><span className="font-semibold text-gray-700">{t.previousNationality}:</span> <span className="text-gray-900">{formData.previousNationality}</span></div>}
                  <div><span className="font-semibold text-gray-700">{t.presentNationality}:</span> <span className="text-gray-900">{formData.presentNationality}</span></div>
                  <div><span className="font-semibold text-gray-700">{t.sex}:</span> <span className="text-gray-900">{formData.sex === 'male' ? t.male : t.female}</span></div>
                  {formData.mahramName && <div><span className="font-semibold text-gray-700">{t.mahramName}:</span> <span className="text-gray-900">{formData.mahramName}</span></div>}
                  {formData.mahramRelationship && <div><span className="font-semibold text-gray-700">{t.mahramRelationship}:</span> <span className="text-gray-900">{formData.mahramRelationship}</span></div>}
                  {formData.maritalStatus && <div><span className="font-semibold text-gray-700">{t.maritalStatus}:</span> <span className="text-gray-900">{formData.maritalStatus}</span></div>}
                  {formData.religion && <div><span className="font-semibold text-gray-700">{t.religion}:</span> <span className="text-gray-900">{formData.religion}</span></div>}
                  {formData.qualification && <div><span className="font-semibold text-gray-700">{t.qualification}:</span> <span className="text-gray-900">{formData.qualification}</span></div>}
                  {formData.profession && <div><span className="font-semibold text-gray-700">{t.profession}:</span> <span className="text-gray-900">{formData.profession}</span></div>}
                  <div className="md:col-span-2"><span className="font-semibold text-gray-700">{t.homeAddress}:</span> <span className="text-gray-900">{formData.homeAddress}</span></div>
                  <div><span className="font-semibold text-gray-700">{t.homeTelephone}:</span> <span className="text-gray-900">{formData.homeTelephone}</span></div>
                  {formData.businessAddress && <div className="md:col-span-2"><span className="font-semibold text-gray-700">{t.businessAddress}:</span> <span className="text-gray-900">{formData.businessAddress}</span></div>}
                  {formData.businessTelephone && <div><span className="font-semibold text-gray-700">{t.businessTelephone}:</span> <span className="text-gray-900">{formData.businessTelephone}</span></div>}
                </div>
              </div>

              {/* Travel Information */}
              <div className="mb-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border-2 border-gray-200 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{t.travelInfoSection}</h3>
                  <button
                    onClick={() => handleEditStep(2)}
                    className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1 bg-blue-50 px-4 py-2 rounded-lg hover:bg-blue-100 transition-all"
                  >
                    {t.editButton}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div><span className="font-semibold text-gray-700">{t.purposeOfTravel}:</span> <span className="text-gray-900">{formData.purposeOfTravel}</span></div>
                  <div><span className="font-semibold text-gray-700">{t.passportNo}:</span> <span className="text-gray-900">{formData.passportNo}</span></div>
                  <div><span className="font-semibold text-gray-700">{t.placeOfIssue}:</span> <span className="text-gray-900">{formData.placeOfIssue}</span></div>
                  <div><span className="font-semibold text-gray-700">{t.dateOfIssueKingdom}:</span> <span className="text-gray-900">{formData.dateOfIssueKingdom}</span></div>
                  <div><span className="font-semibold text-gray-700">{t.passportExpiry}:</span> <span className="text-gray-900">{formData.passportExpiry}</span></div>
                  <div><span className="font-semibold text-gray-700">{t.dateOfDeparture}:</span> <span className="text-gray-900">{formData.dateOfDeparture}</span></div>
                  {formData.durationOfStay && <div><span className="font-semibold text-gray-700">{t.durationOfStay}:</span> <span className="text-gray-900">{formData.durationOfStay}</span></div>}
                  <div><span className="font-semibold text-gray-700">{t.destination}:</span> <span className="text-gray-900">{formData.destination}</span></div>
                  <div><span className="font-semibold text-gray-700">{t.modeOfPayment}:</span> <span className="text-gray-900">{formData.modeOfPayment}</span></div>
                  {formData.ticketNo && <div><span className="font-semibold text-gray-700">{formData.modeOfPayment === 'cheque' ? t.chequeNo : t.ticketNo}:</span> <span className="text-gray-900">{formData.ticketNo}</span></div>}
                  {formData.carrierName && <div><span className="font-semibold text-gray-700">{t.carrierName}:</span> <span className="text-gray-900">{formData.carrierName}</span></div>}
                </div>
              </div>

              {/* Additional Information */}
              <div className="mb-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border-2 border-gray-200 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{t.additionalInfoSection}</h3>
                  <button
                    onClick={() => handleEditStep(3)}
                    className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1 bg-blue-50 px-4 py-2 rounded-lg hover:bg-blue-100 transition-all"
                  >
                    {t.editButton}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                </div>
                {formData.companyName && (
                  <div className="mb-4 text-sm">
                    <span className="font-semibold text-gray-700">{t.companyName}:</span> 
                    <span className="text-gray-900"> {formData.companyName}</span>
                  </div>
                )}
                {formData.dependents && formData.dependents.length > 0 && (
                  <div>
                    <p className="font-semibold text-gray-700 mb-3 text-sm">{t.dependentsTravel}:</p>
                    <div className="space-y-3">
                      {formData.dependents.map((dep, idx) => {
                        // Get relationship label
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
                        
                        const relationshipLabel = relationshipOptions.find(r => r.value === dep.relationship)?.label || dep.relationship;
                        
                        return (
                          <div key={idx} className="bg-white rounded-lg p-4 border border-gray-300">
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div><span className="font-medium text-gray-600">{t.fullName}:</span> {dep.fullName}</div>
                              <div><span className="font-medium text-gray-600">{t.relationshipLabel}:</span> {relationshipLabel}</div>
                              <div><span className="font-medium text-gray-600">{t.dateOfBirth}:</span> {dep.dateOfBirth}</div>
                              <div><span className="font-medium text-gray-600">{t.sexLabel}:</span> {dep.sex === 'male' ? t.male : t.female}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                {!formData.companyName && (!formData.dependents || formData.dependents.length === 0) && (
                  <p className="text-gray-500 text-sm italic">{language === 'ar' ? 'لم يتم تقديم معلومات إضافية' : 'No additional information provided'}</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center mt-10 pt-6 border-t-2 border-gray-200">
                <button
                  onClick={() => {
                    setShowReview(false);
                    setErrors({});
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all"
                >
                  <ChevronRight className={`w-5 h-5 ${isRTL ? '' : 'rotate-180'}`} />
                  {t.backToReview}
                </button>

                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className={`inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all shadow-lg
                    ${loading 
                      ? 'bg-green-600 text-white cursor-wait' 
                      : 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700 hover:shadow-xl transform hover:-translate-y-0.5'
                    }`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {t.submitting}
                    </>
                  ) : (
                    <>
                      {t.submit}
                      <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-emerald-50 py-8 px-4 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-5xl mx-auto">
        <div className="bg-white shadow-2xl rounded-3xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 text-white p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-white opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.15) 0%, transparent 50%)'
              }}></div>
            </div>
            <div className="text-center relative">
              <h1 className="text-2xl md:text-4xl font-bold tracking-tight">{t.title}</h1>
              <p className="text-base md:text-lg mt-3 text-green-50 font-medium">{t.subtitle}</p>
            </div>
          </div>

          {/* Improved Progress Steps */}
          <div className="p-6 bg-gradient-to-b from-white to-gray-50 border-b border-gray-200">
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-between items-center relative">
                {/* Connection Line */}
                <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-gray-200 rounded-full transform -translate-y-1/2 z-0">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${((step - 1) / 2) * 100}%` }}
                  />
                </div>

                {[
                  { num: 1, icon: User, label: language === 'ar' ? 'شخصية' : 'Personal' },
                  { num: 2, icon: Plane, label: language === 'ar' ? 'سفر' : 'Travel' },
                  { num: 3, icon: FileCheck, label: language === 'ar' ? 'إضافية' : 'Additional' }
                ].map((s, idx) => (
                  <div key={s.num} className="flex flex-col items-center relative z-10">
                    <div
                      className={`w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center font-bold text-base md:text-lg transition-all duration-300 shadow-sm
                        ${step === s.num
                          ? 'bg-gradient-to-br from-green-600 to-emerald-600 text-white scale-110 ring-4 ring-green-200 shadow-lg'
                          : isStepCompleted(s.num)
                          ? 'bg-gradient-to-br from-green-500 to-emerald-500 text-white'
                          : step > s.num
                          ? 'bg-gradient-to-br from-green-400 to-emerald-400 text-white'
                          : 'bg-white border-2 border-gray-300 text-gray-400'
                        }`}
                    >
                      {isStepCompleted(s.num) && step > s.num ? (
                        <Check className="w-6 h-6" strokeWidth={3} />
                      ) : (
                        <s.icon className="w-6 h-6" strokeWidth={2.5} />
                      )}
                      {step === s.num && (
                        <div className="absolute inset-0 rounded-full animate-ping bg-green-400 opacity-20" />
                      )}
                    </div>
                    <div className={`mt-2 text-xs font-medium transition-colors
                      ${step === s.num ? 'text-green-700 font-bold' : isStepCompleted(s.num) ? 'text-green-600' : 'text-gray-500'}`}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 md:p-10 bg-white">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                {step === 1 && t.step1Title}
                {step === 2 && t.step2Title}
                {step === 3 && t.step3Title}
              </h2>
              <div className="h-1.5 w-24 bg-gradient-to-r from-green-600 to-emerald-500 rounded-full"></div>
            </div>

            <div className="min-h-[400px]">
              {step === 1 && (
                <Step1 
                  formData={formData} 
                  handleInputChange={handleInputChange} 
                  t={t}
                  errors={errors}
                />
              )}
              {step === 2 && (
                <Step2 
                  formData={formData} 
                  handleInputChange={handleInputChange} 
                  t={t}
                  errors={errors}
                />
              )}
              {step === 3 && (
                <Step3 
                  formData={formData} 
                  handleInputChange={handleInputChange}
                  handleDependentChange={handleDependentChange}
                  addDependent={addDependent}
                  removeDependent={removeDependent}
                  t={t}
                  errors={errors}
                />
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-10 pt-8 border-t-2 border-gray-200">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setStep(step - 1);
                    setErrors({});
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all shadow-sm hover:shadow-md"
                >
                  <ChevronRight className={`w-5 h-5 ${isRTL ? '' : 'rotate-180'}`} />
                  {t.previous}
                </button>
              ) : (
                <div></div>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                {t.next}
                <ChevronRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Evisa;