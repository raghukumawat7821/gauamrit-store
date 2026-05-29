/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  size: string; // "500ml", "1L", "2L", "5L"
  tag?: string; // "Glass Jar", "Premium Tin", "Bundle", "Gift Idea"
  image: string;
  description: string;
  benefits?: string[];
  reviewsCount?: number;
  rating?: number;
  images?: string[]; // for gallery
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type ViewState = 'HOME' | 'SHOP' | 'DETAIL' | 'CHECKOUT';
