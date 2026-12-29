export interface CourseDto {
  id: number;
  title: string;
  price: number;
  instructorName: string;
  imageUrl: string | null;
  category?: string | null;
  description?: string | null;
  startDate?: Date | string;
  discount?: number;
  isActive?: boolean;
}
