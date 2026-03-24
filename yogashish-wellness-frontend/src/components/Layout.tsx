// import { ReactNode } from 'react';
// // import { useAuth } from '@/contexts/AuthContext';
// // import { Button } from '@/components/ui/button';
// import { useAuth } from '../contexts/AuthContext';
// import { Button } from '../components/ui/button';
// import { LogOut, Menu } from 'lucide-react';
// import { Sheet, SheetContent, SheetTrigger } from '../components/ui/sheet';
// import Sidebar from './Sidebar';
// import { Outlet } from 'react-router-dom';

// interface LayoutProps {
//   children: ReactNode;
// }

// const Layout = ({ children }: LayoutProps) => {
//   const { user, logout } = useAuth();

//   return (
//     <div className="min-h-screen bg-background">
//       <header className="sticky top-0 z-50 border-b bg-card">
//         <div className="container flex h-16 items-center justify-between">
//           <div className="flex items-center gap-4">
//             <Sheet>
//               <SheetTrigger asChild className="lg:hidden">
//                 <Button variant="ghost" size="icon">
//                   <Menu className="h-5 w-5" />
//                 </Button>
//               </SheetTrigger>
//               <SheetContent side="left" className="w-64 p-0">
//                 <Sidebar />
//               </SheetContent>
//             </Sheet>
//             <h1 className="text-xl font-semibold text-foreground">Namaste Hub</h1>
//           </div>
//           <div className="flex items-center gap-4">
//             <span className="text-sm text-muted-foreground hidden sm:inline">
//               {user?.name} ({user?.role})
//             </span>
//             <Button variant="ghost" size="icon" onClick={logout}>
//               <LogOut className="h-5 w-5" />
//             </Button>
//           </div>
//         </div>
//       </header>
//       <div className="container flex">
//         <aside className="hidden lg:block w-64 border-r min-h-[calc(100vh-4rem)] sticky top-16">
//           <Sidebar />
//         </aside>
//         <main className="flex-1 p-6">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Layout;



import { Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { LogOut, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '../components/ui/sheet';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-card">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
                  <Navbar />

            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <Sidebar />
              </SheetContent>
            </Sheet>
            <h1 className="text-xl font-semibold">Namaste Hub</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm hidden sm:inline">
              {user?.name} ({user?.role})
            </span>
            <Button variant="ghost" size="icon" onClick={logout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container flex">
        <aside className="hidden lg:block w-64 border-r sticky top-16">
          <Sidebar />
        </aside>
        <main className="flex-1 p-6">
          <Outlet /> {/* 👈 THIS IS KEY */}
        </main>
      </div>
    </div>
  );
};

export default Layout;
