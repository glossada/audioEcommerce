import { OrderStatus, PaymentStatus, ShippingMode, StockLevel, UserRole } from './enums'

// ─── Users ────────────────────────────────────────────────────────────────────

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  isActive: boolean
  createdAt: string
}

// ─── Categories ───────────────────────────────────────────────────────────────

export interface Category {
  id: string
  name: string
  slug: string
  isActive: boolean
  subcategories?: Subcategory[]
}

export interface Subcategory {
  id: string
  name: string
  slug: string
  categoryId: string
  isActive: boolean
}

// ─── Attributes ───────────────────────────────────────────────────────────────

export interface Attribute {
  id: string
  name: string
  isActive: boolean
  values: AttributeValue[]
}

export interface AttributeValue {
  id: string
  attributeId: string
  value: string
}

// ─── Products ─────────────────────────────────────────────────────────────────

export interface ProductImage {
  id: string
  url: string
  order: number
  isCover: boolean
}

export interface Product {
  id: string
  title: string
  slug: string
  description: string
  category: Category
  subcategory: Subcategory
  attributeValues: AttributeValue[]
  price: number
  isOnSale: boolean
  salePrice: number | null
  stockLevel: StockLevel
  images: ProductImage[]
  isActive: boolean
  createdAt: string
}

export interface ProductFilters {
  categoryId?: string
  subcategoryId?: string
  attributeValueIds?: string[]
  onSaleOnly?: boolean
  search?: string
  orderBy?: 'price_asc' | 'price_desc' | 'newest' | 'name_asc'
  page?: number
  limit?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// ─── Cart ─────────────────────────────────────────────────────────────────────

export interface CartItem {
  productId: string
  title: string
  price: number
  coverImage: string
  quantity: number
  subtotal: number
}

export interface Cart {
  items: CartItem[]
  total: number
}

// ─── Orders ───────────────────────────────────────────────────────────────────

export interface ShippingAddress {
  fullName: string
  street: string
  number: string
  floor?: string
  city: string
  province: string
  postalCode: string
  phone: string
}

export interface OrderItem {
  id: string
  productId: string
  title: string
  unitPrice: number
  quantity: number
  subtotal: number
}

export interface Order {
  id: string
  userId: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  shippingCost: number
  total: number
  shippingAddress: ShippingAddress
  paymentId: string | null
  paymentStatus: PaymentStatus
  createdAt: string
  updatedAt: string
}

// ─── Banners ──────────────────────────────────────────────────────────────────

export interface Banner {
  id: string
  imageUrl: string
  linkUrl: string | null
  position: number
  isActive: boolean
}

// ─── Promotions ───────────────────────────────────────────────────────────────

export interface Promotion {
  id: string
  name: string
  type: 'PERCENTAGE' | 'FIXED_AMOUNT'
  value: number
  startDate: string
  endDate: string
  isActive: boolean
}

// ─── Shipping ─────────────────────────────────────────────────────────────────

export interface ShippingConfig {
  mode: ShippingMode
}

export interface ShippingQuote {
  cost: number
  estimatedDays: number
  provider: ShippingMode
}
