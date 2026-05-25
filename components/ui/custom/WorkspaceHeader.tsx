"use client";

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { UserButton, useUser } from '@clerk/nextjs'
import { User } from 'lucide-react'

function WorkspaceHeader() {
  const { isSignedIn, isLoaded } = useUser();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className='flex w-full justify-between items-center p-4 border-b border-gray-200 bg-white'>
        {/* Logo */}
        <div className='flex items-center gap-2'>
            <Image src={'/logo.svg'} alt='logo' width={40} height={40}/>
            <span className='font-extrabold text-xl text-black'>Testify AI</span>
        </div>

        {/* Menu Options */}
        <ul className='flex gap-8 text-base font-semibold text-gray-700'>
            <li className='hover:text-blue-700 cursor-pointer transition-colors'>Workspace</li>
            <li className='hover:text-blue-700 cursor-pointer transition-colors'>Pricing</li>
            <li className='hover:text-blue-700 cursor-pointer transition-colors'>Support</li>
        </ul>

        {/* User Button */}
        <div className='flex items-center justify-end w-[120px]'>
            {isLoaded && isSignedIn ? (
              <UserButton />
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(prev => !prev)}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 border border-gray-300 flex items-center justify-center text-gray-600 transition-colors shadow-sm focus:outline-none cursor-pointer"
                  aria-haspopup="true"
                  aria-expanded={isDropdownOpen}
                >
                  <User className="w-5 h-5" />
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50 text-left">
                    <div className="px-4 py-2 text-xs font-semibold text-gray-500 border-b border-gray-100">
                      Guest Session
                    </div>
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        alert("Switch Account clicked!");
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors block cursor-pointer"
                    >
                      Switch Account
                    </button>
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        alert("Add Account clicked!");
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors block cursor-pointer"
                    >
                      Add Account
                    </button>
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        alert("Remove Account clicked!");
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors block cursor-pointer"
                    >
                      Remove Account
                    </button>
                    <div className="border-t border-gray-100 my-1"></div>
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        alert("Sign In clicked!");
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-blue-600 font-medium hover:bg-blue-50 transition-colors block cursor-pointer"
                    >
                      Sign In
                    </button>
                  </div>
                )}
              </div>
            )}
        </div>
    </div>
  )
}

export default WorkspaceHeader