// import { Link, useLocation } from 'react-router-dom';
// // import { useAuth } from '@/contexts/AuthContext';
// // import { cn } from '@/lib/utils';
// import { useAuth } from '../contexts/AuthContext';
// import { cn } from '../lib/utils';
// import {
//   LayoutDashboard,
//   Calendar,
//   BookOpen,
//   FileText,
//   Star,
//   Users,
//   CreditCard,
//   BarChart,
//   CheckCircle,
//   MessageSquare,
//   DollarSign
// } from 'lucide-react';

// const Sidebar = () => {
//   const { user } = useAuth();
//   const location = useLocation();

//   const studentLinks = [
//     { href: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
//     { href: '/student/schedule', icon: Calendar, label: 'Class Schedule' },
//     { href: '/student/bookings', icon: BookOpen, label: 'My Bookings' },
//     { href: '/student/plan', icon: FileText, label: 'Yoga Plan' },
//     { href: '/student/feedback', icon: Star, label: 'Feedback' },
//   ];

//   const instructorLinks = [
//     { href: '/instructor/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
//     { href: '/instructor/schedule', icon: Calendar, label: 'Manage Schedule' },
//     { href: '/instructor/attendance', icon: CheckCircle, label: 'Attendance' },
//     { href: '/instructor/feedback', icon: MessageSquare, label: 'Feedback' },
//   ];

//   const adminLinks = [
//     { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
//     { href: '/admin/users', icon: Users, label: 'User Accounts' },
//     { href: '/admin/memberships', icon: CreditCard, label: 'Memberships' },
//     { href: '/admin/payments', icon: DollarSign, label: 'Payments' },
//     { href: '/admin/reports', icon: BarChart, label: 'Reports' },
//   ];

//   const links = user?.role === 'admin' ? adminLinks :
//                 user?.role === 'instructor' ? instructorLinks :
//                 studentLinks;

//   return (
//     <nav className="space-y-2 p-4">
//       {links.map((link) => {
//         const Icon = link.icon;
//         const isActive = location.pathname === link.href;

//         return (
//           <Link
//             key={link.href}
//             to={link.href}
//             className={cn(
//               "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
//               isActive
//                 ? "bg-primary text-primary-foreground"
//                 : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
//             )}
//           >
//             <Icon className="h-4 w-4" />
//             {link.label}
//           </Link>
//         );
//       })}
//     </nav>
//   );
// };

// export default Sidebar;

import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { cn } from "../lib/utils";
import {
  LayoutDashboard,
  Calendar,
  BookOpen,
  FileText,
  Star,
  Users,
  CreditCard,
  BarChart,
  CheckCircle,
  MessageSquare,
  DollarSign,
} from "lucide-react";

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const studentLinks = [
    { href: "/student/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/student/schedule", icon: Calendar, label: "Schedule" },
    { href: "/student/bookings", icon: BookOpen, label: "My Bookings" },
    { href: "/student/yogaplan", icon: FileText, label: "Yoga Plan" },
    { href: "/student/feedback", icon: Star, label: "Feedback" },
  ];

  const instructorLinks = [
    {
      href: "/instructor/dashboard",
      icon: LayoutDashboard,
      label: "Dashboard",
    },
    { href: "/instructor/schedule", icon: Calendar, label: "Schedule" },
    { href: "/instructor/attendance", icon: CheckCircle, label: "Attendance" },
    { href: "/instructor/feedback", icon: MessageSquare, label: "Feedback" },
  ];

  const adminLinks = [
    { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/users", icon: Users, label: "Users" },
    { href: "/admin/memberships", icon: CreditCard, label: "Memberships" },
    { href: "/admin/payments", icon: DollarSign, label: "Payments" },
    { href: "/admin/reports", icon: BarChart, label: "Reports" },
  ];

  const links =
    user?.role === "admin"
      ? adminLinks
      : user?.role === "instructor"
        ? instructorLinks
        : studentLinks;

  return (
    <nav className="space-y-2 p-4">
      {links.map((link) => {
        const Icon = link.icon;
        const isActive = location.pathname === link.href;

        return (
          <Link
            key={link.href}
            to={link.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-5 text-base font-medium",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            <Icon className="h-4 w-4" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
};

export default Sidebar;
