import { contactInfo } from '../data/navigationData';

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello SR CARDS, I would like to know more about your ID card services.';

export function getWhatsAppUrl(customMessage = WHATSAPP_DEFAULT_MESSAGE) {
  const cleanNumber = contactInfo.whatsappNumber.replace(/[^0-9]/g, '');
  const encodedMessage = encodeURIComponent(customMessage);
  if (!cleanNumber) {
    return `https://wa.me/?text=${encodedMessage}`;
  }
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}
