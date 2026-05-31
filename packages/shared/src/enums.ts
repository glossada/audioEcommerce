export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER',
}

export enum StockLevel {
  HIGH = 'ALTO',
  MEDIUM = 'MEDIO',
  LOW = 'BAJO',
  OUT_OF_STOCK = 'AGOTADO',
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PAID = 'PAID',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

export enum ShippingMode {
  CUSTOM = 'CUSTOM',
  ANDREANI = 'ANDREANI',
  OCA = 'OCA',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  REFUNDED = 'REFUNDED',
}
