"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

export function AdminNavbar({ userPhotoUrl, userName, userEmail }: { userPhotoUrl?: string | null, userName?: string | null, userEmail?: string | null }) {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#006655]/10 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 rounded-lg bg-[#006655] flex items-center justify-center shadow-sm">
                <span className="material-icons text-white text-[20px]">domain</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-[#19322F]">MVP Hotel</span>
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link 
                href="/admin/properties" 
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                  pathname.startsWith("/admin/properties") 
                  ? "border-[#006655] text-[#006655]" 
                  : "border-transparent text-gray-500 hover:text-[#006655] hover:border-[#006655]/30"
                }`}
              >
                Dashboard
              </Link>
              <Link 
                href="#" 
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                  pathname === "/admin/listings" 
                  ? "border-[#006655] text-[#006655]" 
                  : "border-transparent text-gray-500 hover:text-[#006655] hover:border-[#006655]/30"
                }`}
              >
                Listings
              </Link>
              <Link 
                href="/admin/users" 
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                  pathname === "/admin/users" 
                  ? "border-[#006655] text-[#006655]" 
                  : "border-transparent text-gray-500 hover:text-[#006655] hover:border-[#006655]/30"
                }`}
              >
                Users
              </Link>
              <Link 
                href="#" 
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                  pathname === "/admin/finance" 
                  ? "border-[#006655] text-[#006655]" 
                  : "border-transparent text-gray-500 hover:text-[#006655] hover:border-[#006655]/30"
                }`}
              >
                Finance
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full text-gray-400 hover:text-[#006655] hover:bg-[#006655]/5 transition-colors relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>
            <div className="relative group flex items-center gap-3 pl-4 border-l border-gray-200 cursor-pointer">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-sm font-semibold text-[#19322F]">{userName || "Admin User"}</span>
                <span className="text-xs text-gray-500">{userEmail || "Premium Agent"}</span>
              </div>
              <div className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden ring-2 ring-transparent group-hover:ring-[#006655]/40 transition-all">
                {userPhotoUrl ? (
                  <Image src={userPhotoUrl} alt="Profile" width={36} height={36} className="object-cover w-full h-full" />
                ) : (
                  <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(userEmail || "Admin")}&background=random`} alt="Profile" className="w-full h-full object-cover" />
                )}
              </div>
              
              <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="w-48 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="text-sm text-[#19322F] font-medium truncate">{userName || "Admin"}</p>
                    <p className="text-xs text-[#19322F]/60 truncate">{userEmail}</p>
                  </div>
                  <Link href="/" className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 border-b border-gray-100">
                    <span className="material-icons text-[18px]">home</span>
                    Go to Home
                  </Link>
                  <button 
                    onClick={async () => {
                      await supabase.auth.signOut();
                      window.location.href = "/";
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    <span className="material-icons text-[18px]">logout</span>
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
