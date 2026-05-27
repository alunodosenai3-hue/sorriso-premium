/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
  verified: boolean;
}

export interface TechBenefit {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface Treatment {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface PortfolioItem {
  id: number;
  category: string;
  title: string;
  imgUrl: string;
  caption: string;
}
