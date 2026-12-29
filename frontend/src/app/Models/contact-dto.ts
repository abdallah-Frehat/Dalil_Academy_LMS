export interface CreateContactMessage {
  name: string;
  email: string;
  phoneNumber: string;
  subject: string;
  message: string;
}

export interface ContactMessage extends CreateContactMessage {
  id: number;
  createdAt: string;
}
