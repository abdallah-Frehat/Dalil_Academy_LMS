export interface CreateCourseDto {
  title: string;
  price: number;
  instructorId: number;
  imageUrl?: string | null;
  category?: string | null;
  description?: string | null;
}
