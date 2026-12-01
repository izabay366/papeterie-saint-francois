import { groupInfo } from "@/data/businessData";
import type { Language } from "@/i18n/translations";

export function getWhatsAppUrl(message?: string): string {
  const number = groupInfo.whatsapp; // 250788247068
  const defaultText = "Hello Saint François Business Group, I would like to inquire about your products and services.";
  const encoded = encodeURIComponent(message || defaultText);
  return `https://wa.me/${number}?text=${encoded}`;
}

export function getProductInquiryUrl(productName: string, language: Language = "EN"): string {
  const messages: Record<Language, string> = {
    EN: `Hello Papeterie Saint François, I would like to order or inquire about "${productName}". Please send me pricing and availability.`,
    RW: `Muraho Papeterie Saint François, ndifuza gutumiza cyangwa kubaza kuri "${productName}". Nyamuneka mumbwire igiciro n'uko iboneka.`,
    FR: `Bonjour Papeterie Saint François, je souhaite commander ou me renseigner sur « ${productName} ». Merci de me communiquer le prix et la disponibilité.`,
  };
  return getWhatsAppUrl(messages[language]);
}

export function getServiceInquiryUrl(
  serviceTitle: string,
  company: "Papeterie" | "Joyful Advisor",
  language: Language = "EN",
): string {
  const messages: Record<Language, string> = {
    EN: `Hello ${company}, I am interested in your service: "${serviceTitle}". Please provide me with details on how to get started.`,
    RW: `Muraho ${company}, nshishikajwe na serivisi ya "${serviceTitle}". Nyamuneka munsobanurire uko nyibona.`,
    FR: `Bonjour ${company}, votre service « ${serviceTitle} » m'intéresse. Pourriez-vous m'indiquer comment en bénéficier?`,
  };
  return getWhatsAppUrl(messages[language]);
}

export function getPublicationInquiryUrl(): string {
  return getWhatsAppUrl(`Hello, I would like to order a copy of the book "Customer Care to Improve Sales Volume" by Munyampundu Vedaste.`);
}

