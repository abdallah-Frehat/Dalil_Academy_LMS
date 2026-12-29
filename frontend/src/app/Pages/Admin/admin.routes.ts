import { Routes } from '@angular/router';
import { AdminLayout } from './admin-layout/admin-layout';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { ManageCourses } from './manage-courses/manage-courses';
import { ManageStudents } from './manage-students/manage-students';
import { ManageInstructors } from './manage-instructors/manage-instructors';
import { ManageMessages } from './manage-messages/manage-messages';
import { ManageReports } from './manage-reports/manage-reports';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        component: AdminDashboard,
      },
      {
        path: 'courses',
        component: ManageCourses,
      },
      {
        path: 'students',
        component: ManageStudents,
      },
      {
        path: 'instructors',
        component: ManageInstructors,
      },
      {
        path: 'messages',
        component: ManageMessages,
      },
      {
        path: 'reports',
        component: ManageReports,
      },
    ],
  },
];
