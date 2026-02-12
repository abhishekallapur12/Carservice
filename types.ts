
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  category: 'maintenance' | 'repairs' | 'detailing' | 'specialized';
}

export interface Testimonial {
  id: string;
  name: string;
  car: string;
  content: string;
  rating: number;
}

export interface BookingData {
  name: string;
  phone: string;
  carBrand: string;
  carModel: string;
  serviceType: string;
  date: string;
}

// Artist interface for compatibility with legacy components
export interface Artist {
  id: string;
  name: string;
  genre: string;
  image: string;
  day: string;
}
