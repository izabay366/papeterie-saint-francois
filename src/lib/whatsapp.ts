import { groupInfo } from "@/data/businessData";

export function getWhatsAppUrl(message?: string): string {
  const number = groupInfo.whatsapp; // 250788247068
  const defaultText = "Hello Saint François Business Group, I would like to inquire about your products and services.";
  const encoded = encodeURIComponent(message || defaultText);
  return `https://wa.me/${number}?text=${encoded}`;
}

export function getProductInquiryUrl(productName: string): string {
  return getWhatsAppUrl(`Hello Papeterie Saint François, I would like to order or inquire about "${productName}". Please send me pricing and availability.`);
}

export function getServiceInquiryUrl(serviceTitle: string, company: "Papeterie" | "Joyful Advisor"): string {
  return getWhatsAppUrl(`Hello ${company}, I am interested in your service: "${serviceTitle}". Please provide me with details on how to get started.`);
}

export function getPublicationInquiryUrl(): string {
  return getWhatsAppUrl(`Hello, I would like to order a copy of the book "Customer Care to Improve Sales Volume" by Munyampundu Vedaste.`);
}

