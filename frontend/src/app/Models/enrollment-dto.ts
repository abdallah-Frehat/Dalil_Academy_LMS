export interface MyEnrollment {
  id: number;
  courseId: number;
  courseTitle: string;
  instructorName: string;
  imageUrl: string | null;
  category: string | null;
  price: number;
  status: 'Pending' | 'Active' | 'Completed' | 'Cancelled';
  enrolledAt: string;
}

export interface PaymentDto {
  id: number;
  courseId: number;
  amountUsd: number;
  payPalOrderId: string;
  status: string;
  createdAt: string;
}

export interface CreateOrderResponse {
  paypalOrderId: string;
  courseId: number;
  amount: number;
  currency: string;
  message: string;
  approvalUrl: string | null; // null when the course is free
}
