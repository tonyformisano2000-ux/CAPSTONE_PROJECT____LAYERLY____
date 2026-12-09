import type { UnknownAction } from "@reduxjs/toolkit";
export type UserRole = "CUSTOMER" | "DESIGNER" | "ADMIN";
export type DesignerLevel = "PROFESSIONAL" | "AMATEUR";
export type OrderStatus = "PENDING" | "PAID" | "FAILED";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  profilePhotoUrl?: string;
  backgroundPhotoUrl?: string;
  location?: string;
  tags?: string[];
  stripeCustomerId?: string;
  createdAt: string;
  designsIds?: string[];
  iban?: string;
  designerLevel?: DesignerLevel;
}

// quello che restituiscono GET /users e GET /users/{id}: solo designer, senza email
export interface PublicUser {
  id: string;
  firstName: string;
  lastName: string;
  profilePhotoUrl?: string;
  backgroundPhotoUrl?: string;
  location?: string;
  designerLevel?: DesignerLevel;
}

export interface Design {
  id: string;
  title: string;
  subtitle?: string;
  publishedAt: string;
  designerId: string;
  technology: string;
  stlFileUrl: string;
  description?: string;
  photoUrls: string[];
  videoUrls?: string[];
  rating: number; // 1-5
  price: number;
  tags: string[];
  designerName: string;
  designerPhotoUrl?: string; // null se il designer non ha una foto profilo
}

export interface Comment {
  id: string;
  designId: string;
  userId: string;
  rating: number; // 1-5
  text: string;
  createdAt: string;
}

export interface Order {
  id: string;
  customerId: string;
  status: OrderStatus;
  total: number;
  createdAt: string;
  stripePaymentIntentId?: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  designId: string;
  priceAtPurchase: number;
}

export interface CartItem {
  designId: string;
  priceSnapshot: number;
  title?: string;
  photoUrl?: string;
}

export interface MainAction {
  type: string;
  payload?: unknown;
}

export interface Mainstate {
  main: {
    count: number;
  };
}

export interface CartContentState {
  content: Array<CartItem>;
}

export interface CartAction extends UnknownAction {
  type: string;
  payload?: string | CartItem;
}

export interface AuthState {
  token: string | null;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;
    profilePhotoUrl?: string;
    location?: string; // arriva dal backend (UserResponseDTO), mostrata in Personal info
  } | null;
}

export interface AuthAction extends UnknownAction {
  type: string;
  payload?: { token: string; user: AuthState["user"] } | AuthState["user"];
}

export interface RootState {
  cart: CartContentState;
  auth: AuthState;
  _persist: {
    version: number;
    rehydrated: boolean;
  };
}
