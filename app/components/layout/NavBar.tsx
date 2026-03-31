"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import LanguageSelector from "./LanguageSelector";
import { useI18n } from "../providers/I18nProvider";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

export default function NavBar() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const { t } = useI18n();
    const [mounted, setMounted] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        setMounted(true);
        const getUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            const currentUser = session?.user || null;
            setUser(currentUser);

            if (currentUser) {
                const { data: roleData } = await supabase
                    .from('user_roles')
                    .select('role')
                    .eq('user_id', currentUser.id)
                    .single();
                setIsAdmin(roleData?.role === 'admin');
            }
        };
        getUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
            const currentUser = session?.user || null;
            setUser(currentUser);
            if (currentUser) {
                const { data: roleData } = await supabase
                    .from('user_roles')
                    .select('role')
                    .eq('user_id', currentUser.id)
                    .single();
                setIsAdmin(roleData?.role === 'admin');
            } else {
                setIsAdmin(false);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    return (
        <nav className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-nordic-dark/10 dark:border-white/5 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                        <div className="w-8 h-8 rounded-lg bg-nordic-dark flex items-center justify-center shadow-sm">
                            <span className="material-icons text-white text-[20px]">domain</span>
                        </div>
                        <span className="text-xl font-semibold tracking-tight text-nordic-dark dark:text-white">
                            MVP Hotel
                        </span>
                    </Link>
                    <div className="hidden md:flex items-center space-x-8">
                        <a
                            className="text-mosque font-medium text-sm border-b-2 border-mosque px-1 py-1"
                            href="#"
                        >
                            {t.nav.buy}
                        </a>
                        <a
                            className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all"
                            href="#"
                        >
                            {t.nav.rent}
                        </a>
                        <a
                            className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all"
                            href="#"
                        >
                            {t.nav.sell}
                        </a>
                        <a
                            className="text-nordic-dark/70 hover:text-nordic-dark font-medium text-sm hover:border-b-2 hover:border-nordic-dark/20 px-1 py-1 transition-all"
                            href="#"
                        >
                            Saved Homes
                        </a>
                    </div>
                    <div className="flex items-center space-x-6">
                        <LanguageSelector />
                        {mounted && (
                            <button
                                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                                className="text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white transition-colors"
                            >
                                <span className="material-icons">{resolvedTheme === "dark" ? "light_mode" : "dark_mode"}</span>
                            </button>
                        )}
                        <button className="text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white transition-colors">
                            <span className="material-icons">search</span>
                        </button>
                        <button className="text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white transition-colors relative">
                            <span className="material-icons">notifications_none</span>
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-background-light dark:border-background-dark"></span>
                        </button>
                        {mounted && user ? (
                            <div className="relative group flex items-center gap-2 pl-2 border-l border-nordic-dark/10 dark:border-white/10 ml-2 cursor-pointer">
                                <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-transparent group-hover:ring-mosque transition-all">
                                    <img
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                        src={user.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.email || "User")}&background=random`}
                                    />
                                </div>
                                <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                    <div className="w-48 bg-white dark:bg-background-dark rounded-xl shadow-lg border border-gray-100 dark:border-white/10 overflow-hidden">
                                        <div className="px-4 py-3 border-b border-gray-100 dark:border-white/10">
                                            <p className="text-sm text-nordic-dark dark:text-white font-medium truncate">{user.user_metadata?.full_name || "User"}</p>
                                            <p className="text-xs text-nordic-dark/60 dark:text-gray-400 truncate">{user.email}</p>
                                        </div>
                                        {isAdmin && (
                                            <Link href="/admin/properties" className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors flex items-center gap-2 border-b border-gray-100 dark:border-white/10">
                                                <span className="material-icons text-[18px]">admin_panel_settings</span>
                                                Admin Panel
                                            </Link>
                                        )}
                                        <button
                                            onClick={() => supabase.auth.signOut()}
                                            className="w-full text-left px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors flex items-center gap-2"
                                        >
                                            <span className="material-icons text-[18px]">logout</span>
                                            Log out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : mounted && (
                            <Link href="/login" className="flex items-center gap-2 pl-2 border-l border-nordic-dark/10 dark:border-white/10 ml-2">
                                <button className="bg-mosque hover:bg-mosque/90 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm hover:shadow-md">
                                    Log In
                                </button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
