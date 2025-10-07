
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import AdminDashboard from '../pages/AdminDashboard';
// import Login from '../pages/Login';

// // Protected Route Component
// interface ProtectedRouteProps {
//     children: React.ReactNode;
//     isAuthenticated?: boolean;
// }

// const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
//     children, 
//     isAuthenticated = true // This would come from your auth context
// }) => {
//     return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
// };

// // Public Route Component (redirect to dashboard if authenticated)
// interface PublicRouteProps {
//     children: React.ReactNode;
//     isAuthenticated?: boolean;
// }

// const PublicRoute: React.FC<PublicRouteProps> = ({ 
//     children, 
//     isAuthenticated = false // This would come from your auth context
// }) => {
//     return !isAuthenticated ? <>{children}</> : <Navigate to="/admin/dashboard" replace />;
// };

// const AppRoutes: React.FC = () => {
//     // This would typically come from a context or state management
//     const isAuthenticated = true; // Mock authentication state
//     const userRole = 'Admin'; // Mock user role

//     return (
//         <Router>
//             <Routes>
//                 {/* Public Routes */}
//                 <Route 
//                     path="/login" 
//                     element={
//                         <PublicRoute isAuthenticated={isAuthenticated}>
//                             <Login />
//                         </PublicRoute>
//                     } 
//                 />

//                 {/* Protected Admin Routes */}
//                 <Route 
//                     path="/admin/dashboard" 
//                     element={
//                         <ProtectedRoute isAuthenticated={isAuthenticated}>
//                             <AdminDashboard />
//                         </ProtectedRoute>
//                     } 
//                 />

//                 {/* Placeholder routes for other admin pages */}
//                 <Route 
//                     path="/admin/dudi" 
//                     element={
//                         <ProtectedRoute isAuthenticated={isAuthenticated}>
//                             <div className="page-placeholder">
//                                 <h1>DUDI Management</h1>
//                                 <p>Halaman manajemen DUDI akan diimplementasikan di sini</p>
//                             </div>
//                         </ProtectedRoute>
//                     } 
//                 />

//                 <Route 
//                     path="/admin/users" 
//                     element={
//                         <ProtectedRoute isAuthenticated={isAuthenticated}>
//                             <div className="page-placeholder">
//                                 <h1>User Management</h1>
//                                 <p>Halaman manajemen pengguna akan diimplementasikan di sini</p>
//                             </div>
//                         </ProtectedRoute>
//                     } 
//                 />

//                 <Route 
//                     path="/admin/settings" 
//                     element={
//                         <ProtectedRoute isAuthenticated={isAuthenticated}>
//                             <div className="page-placeholder">
//                                 <h1>Settings</h1>
//                                 <p>Halaman pengaturan akan diimplementasikan di sini</p>
//                             </div>
//                         </ProtectedRoute>
//                     } 
//                 />

//                 {/* Teacher Routes (Guru) */}
//                 <Route 
//                     path="/teacher/dashboard" 
//                     element={
//                         <ProtectedRoute isAuthenticated={isAuthenticated}>
//                             <div className="page-placeholder">
//                                 <h1>Teacher Dashboard</h1>
//                                 <p>Dashboard guru akan diimplementasikan di sini</p>
//                             </div>
//                         </ProtectedRoute>
//                     } 
//                 />

//                 {/* Student Routes (Siswa) */}
//                 <Route 
//                     path="/student/dashboard" 
//                     element={
//                         <ProtectedRoute isAuthenticated={isAuthenticated}>
//                             <div className="page-placeholder">
//                                 <h1>Student Dashboard</h1>
//                                 <p>Dashboard siswa akan diimplementasikan di sini</p>
//                             </div>
//                         </ProtectedRoute>
//                     } 
//                 />

//                 {/* Default redirects based on role */}
//                 <Route 
//                     path="/" 
//                     element={
//                         isAuthenticated ? (
//                             userRole === 'Admin' ? <Navigate to="/admin/dashboard" replace /> :
//                             userRole === 'Guru' ? <Navigate to="/teacher/dashboard" replace /> :
//                             userRole === 'Siswa' ? <Navigate to="/student/dashboard" replace /> :
//                             <Navigate to="/login" replace />
//                         ) : (
//                             <Navigate to="/login" replace />
//                         )
//                     } 
//                 />

//                 {/* 404 Route */}
//                 <Route 
//                     path="*" 
//                     element={
//                         <div className="page-placeholder error-404">
//                             <h1>404 - Page Not Found</h1>
//                             <p>Halaman yang Anda cari tidak ditemukan.</p>
//                             <a href="/">Kembali ke Dashboard</a>
//                         </div>
//                     } 
//                 />
//             </Routes>
//         </Router>
//     );
// };

// export default AppRoutes;