"use client";

import { useState, useTransition, useEffect } from "react";
import { getAdminUsers, updateUserRole } from "@/app/actions/admin";
import Image from "next/image";

type UserData = {
  id: string;
  email: string;
  role: string;
  created_at: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  const totalUsers = users.length;
  const totalPages = Math.ceil(totalUsers / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = users.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    fetchUsers();
    const handler = () => setOpenDropdown(null);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  async function fetchUsers() {
    try {
      setLoading(true);
      const data = await getAdminUsers();
      setUsers(data as UserData[]);
    } catch (err: any) {
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  const handleRoleChange = (userId: string, newRole: string) => {
    startTransition(async () => {
      try {
        await updateUserRole(userId, newRole as "admin" | "user");
        setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
        setOpenDropdown(null);
        setToastMessage(`Role updated successfully to ${newRole === "admin" ? "Administrator" : "Viewer"}`);
        setTimeout(() => setToastMessage(""), 3000);
      } catch {
        alert("Failed to update role.");
      }
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#EEF6F6]">
        <div className="text-[#19322F]/60 text-sm">Loading user directory...</div>
      </div>
    );
  }
  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <>

      <header className="w-full pt-8 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#19322F]">User Directory</h1>
            <p className="text-[#19322F]/60 mt-1 text-sm">Manage user access and roles for your properties.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative group w-full md:w-80">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-[#19322F]/40 group-focus-within:text-[#006655]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <input className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg bg-white text-[#19322F] shadow-sm placeholder-[#19322F]/30 focus:ring-2 focus:ring-[#006655] focus:bg-white transition-all text-sm outline-none" placeholder="Search by name, email..." type="text" />
            </div>
            <button className="bg-[#006655] hover:bg-[#004d40] text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-md shadow-[#006655]/20 transition-all transform hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 whitespace-nowrap">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Add User
            </button>
          </div>
        </div>

        <div className="mt-8 flex gap-6 border-b border-[#19322F]/10 overflow-x-auto">
          <button className="pb-3 text-sm font-semibold text-[#006655] border-b-2 border-[#006655]">All Users</button>
          <button className="pb-3 text-sm font-medium text-[#19322F]/60 hover:text-[#19322F] transition-colors">Agents</button>
          <button className="pb-3 text-sm font-medium text-[#19322F]/60 hover:text-[#19322F] transition-colors">Brokers</button>
          <button className="pb-3 text-sm font-medium text-[#19322F]/60 hover:text-[#19322F] transition-colors">Admins</button>
        </div>
      </header>

      <main className="flex-grow px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pb-12 space-y-4">
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#19322F]/50 mb-2">
          <div className="col-span-4">User Details</div>
          <div className="col-span-3">Role & Status</div>
          <div className="col-span-3">Performance</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {paginatedUsers.map((user) => {
          const isAdmin = user.role === "admin";
          const isOpen = openDropdown === user.id;

          return (
            <div key={user.id} className={`group relative rounded-xl p-5 shadow-sm border flex flex-col md:grid md:grid-cols-12 gap-4 items-center transition-all duration-200 
              ${isOpen ? "z-[200]" : "z-10"} 
              ${isAdmin ? "bg-[#D9ECC8] border-transparent hover:shadow-[0_4px_20px_-2px_rgba(25,50,47,0.05)]" : "bg-white border-gray-100 hover:bg-[#D9ECC8]"}
            `}>
              <div className="col-span-12 md:col-span-4 flex items-center w-full">
                <div className="relative flex-shrink-0">
                  <div className={`h-12 w-12 rounded-full flex items-center justify-center text-lg font-bold text-white uppercase
                    ${isAdmin ? "bg-[#006655] border-2 border-white" : "bg-gray-400"}`}>
                    {user.email.substring(0, 1)}
                  </div>
                  <span className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-white ${isAdmin ? "bg-yellow-400" : "bg-green-400"}`}></span>
                </div>
                <div className="ml-4 overflow-hidden">
                  <div className="text-sm font-bold text-[#19322F] truncate">{user.email}</div>
                  <div className="text-xs text-[#19322F]/70 truncate">Joined: {new Date(user.created_at).toLocaleDateString()}</div>
                  <div className={`mt-1 text-[10px] px-2 py-0.5 inline-block rounded ${isAdmin ? "bg-white/50 text-[#19322F]/60" : "bg-gray-50 text-[#19322F]/50 group-hover:bg-white/50 transition-colors"}`}>ID: #{user.id.substring(0, 8)}</div>
                </div>
              </div>

              <div className="col-span-12 md:col-span-3 w-full flex items-center justify-between md:justify-start gap-4">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${isAdmin ? "bg-[#19322F] text-white" : "bg-gray-100 text-gray-600"}`}>
                  {isAdmin ? "Administrator" : "Viewer"}
                </span>
                <div className="flex items-center text-xs text-[#19322F]/60">
                  <svg className={`w-3.5 h-3.5 mr-1 ${isAdmin ? 'text-[#006655]' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Active
                </div>
              </div>

              <div className="col-span-12 md:col-span-3 w-full grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#19322F]/50">Properties</div>
                  <div className="text-sm font-semibold text-[#19322F]">{isAdmin ? "-" : "0"}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#19322F]/50">{isAdmin ? "Access Level" : "Last Login"}</div>
                  <div className="text-sm font-semibold text-[#19322F]">{isAdmin ? "Level 5" : "2mo ago"}</div>
                </div>
              </div>

              <div className="col-span-12 md:col-span-2 w-full flex justify-end relative">
                <button 
                  disabled={isPending}
                  onClick={(e) => { e.stopPropagation(); setOpenDropdown(isOpen ? null : user.id); }}
                  className={`inline-flex items-center px-4 py-2 text-xs font-medium rounded-lg focus:outline-none transition-colors w-full md:w-auto justify-center
                  ${isAdmin ? "bg-[#006655] text-white shadow-md hover:bg-[#004d40]" : "border border-gray-200 bg-transparent text-[#19322F]/70 hover:border-[#19322F] hover:text-[#19322F] group-hover:bg-white group-hover:shadow-sm"}`}>
                  Change Role
                  <svg className={`w-4 h-4 ml-2 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>

                {isOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 rounded-lg shadow-xl bg-[#006655] overflow-hidden z-[100]" onClick={(e) => e.stopPropagation()}>
                    <div className="py-1">
                      <button onClick={() => handleRoleChange(user.id, "admin")} className={`w-full text-left flex items-center px-4 py-3 text-xs transition-colors ${isAdmin ? "text-white bg-white/10 font-medium" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
                        <svg className={`w-4 h-4 mr-3 ${isAdmin ? "text-white" : "text-white/50"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                        Administrator
                      </button>
                      <button onClick={() => handleRoleChange(user.id, "user")} className={`w-full text-left flex items-center px-4 py-3 text-xs transition-colors ${!isAdmin ? "text-white bg-white/10 font-medium" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
                        <svg className={`w-4 h-4 mr-3 ${!isAdmin ? "text-white" : "text-white/50"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                        Viewer
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {users.length === 0 && (
           <div className="p-8 text-center text-[#19322F]/50 border border-dashed rounded-xl border-[#19322F]/20 bg-white">
             No users found.
           </div>
        )}
      </main>

      <footer className="mt-auto border-t border-[#19322F]/5 bg-[#EEF6F6] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-[#19322F]/60">
                Showing <span className="font-medium text-[#19322F]">{totalUsers === 0 ? 0 : startIndex + 1}</span> to <span className="font-medium text-[#19322F]">{Math.min(startIndex + itemsPerPage, totalUsers)}</span> of <span className="font-medium text-[#19322F]">{totalUsers}</span> users
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-none -space-x-px" aria-label="Pagination">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md text-sm font-medium text-[#19322F]/50 hover:text-[#006655] transition-colors disabled:opacity-50"
                >
                  <span className="sr-only">Previous</span>
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" /></svg>
                </button>
                <div className="relative inline-flex items-center px-4 py-2 text-sm font-medium rounded-md mx-1 text-[#19322F]/70">
                  Page {currentPage} of {totalPages === 0 ? 1 : totalPages}
                </div>
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage >= totalPages || totalPages === 0}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md text-sm font-medium text-[#19322F]/50 hover:text-[#006655] transition-colors disabled:opacity-50"
                >
                  <span className="sr-only">Next</span>
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" /></svg>
                </button>
              </nav>
            </div>
          </div>
        </div>
      </footer>
      
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-[#006655] text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 z-[100] transition-all duration-300">
          <svg className="w-5 h-5 text-[#D9ECC8]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}
    </>
  );
}
