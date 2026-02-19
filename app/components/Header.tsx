"use client";

import { User } from "@supabase/supabase-js";
import { supabase } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

type HeaderProps = {
  user: User | null;
};

export default function Header({ user }: HeaderProps) {
  const router = useRouter();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const getInitials = () => {
    if (!user) return "";

    const name =
      user.user_metadata?.full_name ||
      user.email ||
      "";

    return name.substring(0, 2).toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-3 py-4 flex items-center justify-between">

   
        <div className="flex items-center gap-3 cursor-pointer select-none">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
            SB
          </div>
          <h1 className="text-lg font-semibold tracking-tight text-gray-800">
            Smart Bookmark
          </h1>
        </div>

        {user && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-900 to-gray-600 text-white flex items-center justify-center font-semibold text-sm shadow-md">
                {getInitials()}
              </div>

              <div className="hidden sm:block text-sm">
                <p className="font-medium text-gray-800">
                  {user.user_metadata?.full_name || "User"}
                </p>
                <p className="text-gray-500 text-xs">
                  {user.email}
                </p>
              </div>
            </div>

            <button
              onClick={handleSignOut}
              className="
                flex items-center gap-2
                px-4 py-2
                rounded-xl
                bg-gray-100
                text-sm font-medium text-gray-700
                transition-all duration-200
                hover:bg-red-400 hover:text-white
                active:scale-95
                shadow-sm
                cursopr pointer
              "
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
