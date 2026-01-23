import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateVolume(radius: number): number {
  // Volume of sphere in cm³ (assuming radius in cm)
  return (4 / 3) * Math.PI * Math.pow(radius, 3)
}
