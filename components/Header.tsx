import React from 'react';
import { UserCircleIcon } from './Icons';

interface HeaderProps {
  isLoggedIn: boolean;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, setIsLoggedIn }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img src="https://picsum.photos/seed/woodwork/40/40" alt="Logo" className="h-8 w-8 rounded-full" />
            <h1 className="ml-3 text-2xl font-bold text-amber-900 tracking-tight">Wood Skill Academy</h1>
          </div>
          <div className="flex items-center">
            {isLoggedIn && <UserCircleIcon className="h-8 w-8 text-stone-500 mr-4" />}
            <button
              onClick={() => setIsLoggedIn(!isLoggedIn)}
              className={`px-4 py-2 text-sm font-semibold rounded-md shadow-sm transition-colors duration-200 ${
                isLoggedIn
                  ? 'bg-amber-100 text-amber-800 hover:bg-amber-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500'
                  : 'bg-amber-700 text-white hover:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-600'
              }`}
            >
              {isLoggedIn ? 'Logout' : 'Login'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;