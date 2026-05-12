/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Outfit {
  id: string;
  name: string;
  image: string;
  tags: string[];
  category: string;
  brand?: string;
  color?: string;
  description?: string;
  careInstructions?: string;
  material?: string;
  origin?: string;
  createdAt?: string;
  userId?: string;
}

export type View = 'splash' | 'home' | 'dashboard' | 'library' | 'upload' | 'profile' | 'login' | 'signup' | 'phone-login' | 'forgot-password';

export const DUMMY_OUTFITS: Outfit[] = [
  {
    id: '1',
    name: 'Ivory Silk Ensemble',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDP21zQ3wLFnPglpk04gJiTZqcZO-xdRD9_kLNVK67Me400sm-48q4Qo6Yqx2dGRJGS8k0z2ryNoEkvtgn6zgZTcWs_eDCzLrlJ9ouHon1iPu0ERb57w1_g84Fh7-JqcNkmJXaF1JQLl4MlcaqekPWMpH690cDYk82jO82cIPEE_zvXYDvyfPuxwUQhUSBea_LGa5sacO-ejNYU33nwa1Dwtl2jPaIAwfYH3sVxCTJFKaw6foUwEBrRRtS0wON09fg3VvidQzFE97k',
    tags: ['Festive', 'Summer'],
    category: 'Ethnic',
    careInstructions: 'Dry clean only. Store in a muslin bag to prevent yellowing.',
    material: 'Pure Mulberry Silk',
    origin: 'Hand-woven in Varanasi, India',
  },
  {
    id: '2',
    name: 'Modern Heritage Set',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6TKr2shIZLfh3KGYWfKXnZ5zBZbDokzBJTHghZYDvndYOPBfq05INi0gLlziWTcPh8dMmeZeqt6_qv0j79FCgrVHsR3RspJHgcaSDw40Ay5oOuq9rVHJus25t0GI9h_-gWZsb-B86NZPJRtDPYhtwEGkKl8mA4RKoNlQWEZNV8XZhABwUXMkRKnW5gYQrFqSA-X41BGFAXXeruTJywQh8GmBURPezjKYht5nSkv6P8SvC2rWeGFwfamu9qGdje7phpigTrwzDO3Y',
    tags: ['Casual', 'Minimal'],
    category: 'Streetwear',
    careInstructions: 'Gentle machine wash cold. Iron on low heat.',
    material: 'Organic Cotton Blend',
    origin: 'Concept Studio, Mumbai',
  },
  {
    id: '3',
    name: 'Executive Formal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoW2OPFFQtpqWTo-n27KebCtHLIndp4qYIz6CAgzRNeJHM6Ba_T4IvEVjQWdNkb0OwBScFQDv8F8XyQqWT_M0_EVSf2eYXfRuh9YYfxFhX0fRmJ-bFE3sSwn_oBjyap_ULauGjDZZJWaZ0BV03FyNAXpGZTXEkTFBWmthq7wexubkgoDChdWuLHeGUst97eHvS6U4xvrWtWZQoSr81rm6aQQKxznjs2ABy1t2PeWbER89kpAN2KNwlVksI33iMm2H1h85Et5oNo6w',
    tags: ['Work', 'Winter'],
    category: 'Formal',
    careInstructions: 'Professional suit cleaning recommended. Brush with a soft bristle brush.',
    material: 'Merino Wool',
    origin: 'Tailored in Savile Row, London',
  },
  {
    id: '4',
    name: 'Royal Forest Draping',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY8T9-kY2Z_eO-oAfRQO7aPcy4NSDezNLJRl6UBR56WxjCsZev0luRKvFHSJDWXyKdF-gtpVWnbfQBenQLXjbCUNqp2SaMdKzqeSa8Rtnf88rSCY0tei5Ht7_F5yG7DxBHQuIkqdgbdrDaMgLhPd6k-kS-vvAG6dpFgRy73fKAyEDL-0bGLFL1zLUY5DVolQWl0p2b-_mi87rrXNsbapiuB-qfOgG9FfLvvGmy7BmRLSFraVfmnreZObMgmw9AH9xJCICGBG4GOfw',
    tags: ['Festive', 'Ethnic'],
    category: 'Ethnic',
    careInstructions: 'Hand wash cold with mild detergent. Line dry in shade.',
    material: 'Hand-block Printed Chiffon',
    origin: 'Bagru Artisans, Rajasthan',
  }
];
