'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../../assets/logo.svg'


interface NavItem {
  name: string;
  link: string;
}

interface DropdownItem {
  name: string;
  link: string;
}

interface Dropdown {
  label: string;
  items: DropdownItem[];
}

const Navigation: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      // Check if window scroll position is greater than 50px
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // Add listener when component mounts
    window.addEventListener('scroll', handleScroll);

    // Clean up listener when component unmounts to prevent memory leaks
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  
  const navigation: NavItem[] = [
    { name: 'Home', link: '/' },
    { name: 'Research', link: '/research' },
  ];

  const dropdowns: Record<string, Dropdown> = {
    about: {
      label: 'About',
      items: [
        { name: 'Who we are', link: '/about/who-we-are' },
        { name: "Founder's Message", link: '/about/founders-message' },
        { name: 'Members', link: '/about/members' },
      ],
    },
    events: {
      label: 'Events',
      items: [
        { name: 'Upcoming events', link: '/events/upcoming' },
        { name: 'Past events', link: '/events/past' },
      ],
    },
    publication: {
      label: 'Articles',
      items: [
        { name: 'Publications', link: '/articles/publication' },
        { name: 'Case Studies', link: '/articles/case-studie' },
        { name: 'Insights', link: '/articles/insight' },
      ],
    },
  };

  

  return (
    <>
      {/* Mobile Navigation */}
      <div className={`${menuOpen ?'bg-background-base' : isScrolled ? 'fixed bg-background-base':'bg-transparent'} lg:hidden  top-0 inset-x-0 w-full z-50`}>
        <nav
          className={`${
            menuOpen ? 'h-fit' : 'h-16'
          } overflow-hidden transition-all duration-300 ease-in-out`}
        >
          <div className="flex items-center justify-between px-4 py-4">
            <div className="flex items-center gap-3">
              <img src={Logo} className='h-10' alt="Neuronet" />
            </div>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`${
                menuOpen ? 'items-center gap-0' : 'items-start gap-1.5'
              } px-3 group flex flex-col cursor-pointer outline-none border-none bg-transparent`}
            >
              <span
                className={`${
                  menuOpen ? 'rotate-45' : 'rotate-0'
                } w-6 group-hover:w-6 h-0.5 duration-300 block bg-primary`}
              ></span>
              <span
                className={`${
                  menuOpen ? 'w-6 -rotate-45 -mt-0.5' : 'rotate-0 mt-0'
                } w-3 group-hover:w-6 h-0.5 duration-300 block bg-primary`}
              ></span>
            </button>
          </div>
          <div className="flex flex-col p-4 space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                onClick={() => setMenuOpen(false)}
                className='py-2'
              >
                {item.name}
              </Link>
            ))}
            {Object.entries(dropdowns).map(([key, dropdown]) => (
              <div key={key}>
                <button
                  onClick={() => setOpenDropdown(openDropdown === key ? null : key)}
                  className="w-full text-left py-2 flex items-center justify-between"
                >
                  {dropdown.label}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openDropdown === key ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === key && (
                  <div className="bg-background-surface rounded-lg p-2 space-y-2 mt-2">
                    {dropdown.items.map((item) => (
                      <Link
                        key={item.name}
                        to={item.link}
                        className="block px-3 py-2 hover:bg-primary hover:text-text-invert rounded"
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link to={'/contact'} className="w-full h-12 flex items-center justify-center bg-primary text-text-invert rounded-md gap-2">
              Contact us
              <ArrowRight size={18}/>
            </Link>
          </div>
        </nav>
      </div>

      {/* Desktop Navigation */}
      <div className={`${isScrolled ? 'fixed  bg-background-base': ''} hidden lg:block top-0 inset-x-0 w-full z-50`}>
        <nav className="max-w-7xl mx-auto py-4 px-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={Logo} className='h-14' alt="Neuronet" />
          </div>
          <div className="flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.link}
              >
                {item.name}
              </Link>
            ))}
            {Object.entries(dropdowns).map(([key, dropdown]) => (
              <div key={key} className="relative group py-4 px-2">
                <button className="flex items-center relative">
                  {dropdown.label}
                  <ChevronDown className="w-4 h-4 absolute -right-5 top-1" />
                </button>
                <div className="absolute left-0 top-14 mt-0 rounded-lg p-2 space-y-2 bg-background-base invisible group-hover:visible z-50 min-w-max">
                  {dropdown.items.map((item) => (
                    <Link
                      key={item.name}
                      to={item.link}
                      className="block px-3 py-2 hover:bg-primary hover:text-text-invert rounded"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <Link to={'/contact'} className="group ml-6 w-38 h-12 flex items-center justify-center bg-primary text-text-invert rounded-md gap-2">
              Contact us
              <ArrowRight size={18} className='hidden group-hover:block'/>
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navigation;
