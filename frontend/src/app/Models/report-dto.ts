export interface ReportSummary {
  totalCourses: number;
  totalStudents: number;
  totalInstructors: number;
  activeEnrollments: number;
  revenueUsd: number;
  topCourses: { courseId: number; title: string; enrollments: number }[];
  recentPayments: RecentPayment[];
}

export interface RecentPayment {
  id: number;
  courseTitle: string;
  studentEmail: string;
  amountUsd: number;
  status: string;
  createdAt: string;
}
