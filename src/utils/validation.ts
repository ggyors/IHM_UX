export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.(com|fr)$/i;
  return emailRegex.test(email);
};

export const getEmailError = (email: string): string => {
  if (!email) return 'L\'email est requis';
  if (!validateEmail(email)) return 'Format d\'email invalide (xxx@yyy.com ou xxx@yyy.fr)';
  return '';
};