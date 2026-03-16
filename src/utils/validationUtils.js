// utils/validationUtils.js - Centralized validation functions
// Import this file in your components: import { validateDateOfBirth, validateDepartureDate, validateExpiryDate, validateIssueDate } from '../utils/validationUtils';

/**
 * Why validate in both component AND handleNext?
 * 1. Component validation: Real-time feedback as user types
 * 2. handleNext validation: Final check before navigation (security layer)
 * 
 * Both use the same centralized validation functions to ensure consistency!
 */

/**
 * Validates date of birth
 * @param {string} dateString - Date string to validate
 * @param {string} lang - Language ('en' or 'ar')
 * @returns {string|null} - Error message or null if valid
 */
export const validateDateOfBirth = (dateString, lang = 'en') => {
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

/**
 * Validates departure date
 * @param {string} departureDate - Date string to validate
 * @param {string} lang - Language ('en' or 'ar')
 * @returns {object} - { valid: boolean, error: string|null }
 */
export const validateDepartureDate = (departureDate, lang = 'en') => {
  if (!departureDate) {
    return { 
      valid: false, 
      error: lang === 'ar' ? 'تاريخ المغادرة مطلوب.' : 'Date of departure is required.' 
    };
  }

  const depDate = new Date(departureDate);
  if (isNaN(depDate.getTime())) {
    return { 
      valid: false, 
      error: lang === 'ar' ? 'تاريخ المغادرة غير صحيح.' : 'Invalid departure date.' 
    };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  depDate.setHours(0, 0, 0, 0);
  
  if (depDate < today) {
    return { 
      valid: false, 
      error: lang === 'ar' ? 'لا يمكن أن يكون تاريخ المغادرة في الماضي.' : 'Departure date cannot be in the past.' 
    };
  }
  
  const maxDepartureDate = new Date(today);
  maxDepartureDate.setFullYear(today.getFullYear() + 1);
  
  if (depDate > maxDepartureDate) {
    return { 
      valid: false, 
      error: lang === 'ar' ? 'لا يمكن أن يكون تاريخ المغادرة أكثر من سنة واحدة من اليوم.' : 'Date of departure cannot be more than 1 year from today.' 
    };
  }
  
  return { valid: true, error: null };
};

/**
 * Validates passport expiry date
 * @param {string} expiryDate - Expiry date string
 * @param {string} departureDate - Departure date string (optional)
 * @param {string} lang - Language ('en' or 'ar')
 * @returns {object} - { valid: boolean, error: string|null }
 */
export const validateExpiryDate = (expiryDate, departureDate, lang = 'en') => {
  if (!expiryDate) {
    return { 
      valid: false, 
      error: lang === 'ar' ? 'تاريخ انتهاء الجواز مطلوب.' : 'Passport expiry date is required.' 
    };
  }

  const expDate = new Date(expiryDate);
  if (isNaN(expDate.getTime())) {
    return { 
      valid: false, 
      error: lang === 'ar' ? 'تاريخ انتهاء الجواز غير صحيح.' : 'Invalid passport expiry date.' 
    };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  expDate.setHours(0, 0, 0, 0);
  
  if (expDate < today) {
    return { 
      valid: false, 
      error: lang === 'ar' ? 'لقد انتهت صلاحية جواز السفر.' : 'Passport has expired.' 
    };
  }

  const maxExpiryDate = new Date(today);
  maxExpiryDate.setFullYear(today.getFullYear() + 10);
  
  if (expDate > maxExpiryDate) {
    return { 
      valid: false, 
      error: lang === 'ar' ? 'لا يمكن أن يكون جواز السفر سارياً لأكثر من 10 سنوات.' : 'Your passport cannot be valid for more than 10 years.' 
    };
  }
  
  if (departureDate) {
    const depDate = new Date(departureDate);
    depDate.setHours(0, 0, 0, 0);
    
    const minExpiryDate = new Date(depDate);
    minExpiryDate.setMonth(depDate.getMonth() + 6);
    minExpiryDate.setHours(0, 0, 0, 0);
    
    if (expDate < minExpiryDate) {
      return { 
        valid: false, 
        error: lang === 'ar' ? 'يجب أن يكون جواز السفر سارياً على الأقل 6 أشهر بعد مغادرتك.' : 'Passport must be valid at least 6 months after your departure.' 
      };
    }
  }
  
  return { valid: true, error: null };
};

/**
 * Validates passport issue date
 * @param {string} issueDate - Issue date string
 * @param {string} expiryDate - Expiry date string (optional)
 * @param {string} departureDate - Departure date string (optional)
 * @param {string} lang - Language ('en' or 'ar')
 * @returns {string|null} - Error message or null if valid
 */
export const validateIssueDate = (issueDate, expiryDate, departureDate, lang = 'en') => {
  if (!issueDate) {
    return lang === 'ar' ? 'تاريخ الإصدار مطلوب.' : 'Date of issue is required.';
  }

  const issue = new Date(issueDate);
  if (isNaN(issue.getTime())) {
    return lang === 'ar' ? 'تاريخ إصدار جواز السفر غير صحيح.' : 'Invalid passport issue date.';
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  issue.setHours(0, 0, 0, 0);

  if (issue >= today) {
    return lang === 'ar' ? 'لا يمكن أن يكون تاريخ الإصدار في المستقبل.' : 'Issue date cannot be in the future.';
  }

  if (expiryDate) {
    const expiry = new Date(expiryDate);
    expiry.setHours(0, 0, 0, 0);
    if (issue >= expiry) {
      return lang === 'ar' ? 'يجب أن يكون تاريخ الإصدار قبل تاريخ انتهاء الصلاحية.' : 'Issue date must be before the expiry date.';
    }
  }

  const tenYearsAgo = new Date(today);
  tenYearsAgo.setFullYear(today.getFullYear() - 10);
  if (issue <= tenYearsAgo) {
    return lang === 'ar' ? 'يجب أن يتم إصدار جواز السفر في آخر 10 سنوات.' : 'Passport must be issued within the last 10 years.';
  }

  if (departureDate) {
    const departure = new Date(departureDate);
    departure.setHours(0, 0, 0, 0);
    if (issue > departure) {
      return lang === 'ar' ? 'يجب أن يتم إصدار جواز السفر قبل تاريخ مغادرتك.' : 'Passport must be issued before your departure date.';
    }
  }

  return null;
};