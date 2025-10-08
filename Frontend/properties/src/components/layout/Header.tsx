'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!isHomePage) {
      setIsVisible(true);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHomePage, pathname]);

    const headerClasses =
      "w-full bg-black text-white transition-opacity duration-300";

  return (
    <header className={headerClasses}>
      <div className="container mx-auto flex justify-between items-center p-4">
        <div className="flex items-center">
          <Link href="/" passHref>
            <Image 
              src="https://cdn.millionluxury.com/image-resizing?image=https://static.millionluxury.com/spinfile/Spin/Data/Estate/IMG/733595ac7750469d92325e641b1e6549.svg?v=945" 
              alt="Million Luxury Logo"
              width={150}
              height={50}
              style={{ filter: 'invert(1)' }}
              unoptimized
            />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
