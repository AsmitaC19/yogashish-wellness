import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Menu, X, Leaf } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    localStorage.clear();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'admin': return '/admin/dashboard';
      case 'instructor': return '/instructor/dashboard';
      default: return '/student/dashboard';
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-primary">
            <Leaf className="w-8 h-8" />
            <span className="font-serif text-4xl font-semibold">Yogashish Wellness</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-lg">
            <Link to="/" className="text-foreground/80 hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/classes" className="text-foreground/80 hover:text-primary transition-colors">
              Classes
            </Link>
            <Link to="/about" className="text-foreground/80 hover:text-primary transition-colors">
              About
            </Link>
            
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link to={getDashboardLink()}>Dashboard
                  {/* <Button variant="ghost" className='text-lg'>Dashboard</Button> */}
                </Link>
                <Button variant="outline" className='text-lg' onClick={handleLogout}>
                  Sign Out
                </Button>
              </div>
            ) : (
              <Link to="/login">
                <Button className='text-base'>Sign In</Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block py-2 text-foreground/80 hover:text-primary">Home</Link>
            <Link to="/classes" className="block py-2 text-foreground/80 hover:text-primary">Classes</Link>
            <Link to="/about" className="block py-2 text-foreground/80 hover:text-primary">About</Link>
            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} className="block py-2 text-foreground/80 hover:text-primary">Dashboard</Link>
                <Button variant="outline" onClick={handleLogout} className="w-full mt-2">Sign Out</Button>
              </>
            ) : (
              <Link to="/login" className="block">
                <Button className="w-full mt-2">Sign In</Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
