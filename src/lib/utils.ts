import { Currency } from "@/types";

export function formatPrice(amountRwf: number, amountUsd: number, currency: Currency = 'RWF'): string {
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amountUsd);
  }

  return new Intl.NumberFormat('en-RW', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(amountRwf) + ' RWF';
}
