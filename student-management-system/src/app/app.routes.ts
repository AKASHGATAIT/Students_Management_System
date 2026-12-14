import { Routes } from '@angular/router';
import { AdminLogin } from './userbase-auth/admin-login/admin-login';
import { StudentLogin } from './userbase-auth/student-login/student-login';
import { ForgotPassword } from './userbase-auth/forgot-password/forgot-password';
import { NewUserCreation } from './userbase-auth/new-user-creation/new-user-creation';
import { StudentDashboard } from './features/dashboard/student-dashboard/student-dashboard';
import { AdminDashboard } from './features/dashboard/admin-dashboard/admin-dashboard';
import { roleGuard } from './core/guards/role.guard';



export const routes: Routes = [
    { path: '', component: StudentLogin },
    { path: 'admin-login', component: AdminLogin },
    { path: 'forgot-password', component: ForgotPassword },
    { path: 'new-user', component: NewUserCreation },
    { path: 'student-dashboard', component: StudentDashboard, canActivate: [roleGuard], data: { role: 'Student' } },
    { path: 'admin-dashboard', component: AdminDashboard, canActivate: [roleGuard], data: { role: 'Admin' } },
    {
        path: 'student-dashboard',
        component: StudentDashboard,
        canActivate: [roleGuard],
        data: { role: 'Student' }
    },
    {
        path: 'fees',
        loadComponent: () =>
            import('./features/fees/fees').then(m => m.Fees)
    },
    {
        path: 'subjects',
        loadComponent: () =>
            import('./features/subjects/subjects').then(m => m.Subjects)
    },
    {
        path: 'results',
        loadComponent: () =>
            import('./features/results/results').then(m => m.Results)
    },
    {
        path: 'documents',
        loadComponent: () =>
            import('./features/documents/documents').then(m => m.Documents)
    }
];
