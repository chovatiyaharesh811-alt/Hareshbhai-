
export enum OrderStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  DELIVERED = 'DELIVERED'
}

export interface Order {
  id: string;
  customerName: string;
  phoneNumber: string;
  vehicleNumber: string;
  vehicleModel: string;
  issue: string;
  status: OrderStatus;
  createdAt: number;
  photoUrl?: string;
}

export interface ImageEditResult {
  imageUrl: string;
  prompt: string;
}
