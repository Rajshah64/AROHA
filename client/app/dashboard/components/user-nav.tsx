"use client";

import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserButton, useUser } from "@clerk/nextjs";
import { Moon, Sun, Settings, LogOut } from "lucide-react";
import { useTheme } from "next-themes";

export function UserNav() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { user } = useUser();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return (
      <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-slate-700 animate-pulse" />
    );
  }

  return (
    <div className="flex items-center gap-3">
      {/* Dark Mode Toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="h-9 w-9 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-gray-100"
        aria-label="Toggle theme"
      >
        {theme === "dark" ? (
          <Sun size={18} />
        ) : (
          <Moon size={18} />
        )}
      </Button>

      {/* User Button */}
      <UserButton
        afterSignOutUrl="/"
        appearance={{
          elements: {
            avatarBox: "h-9 w-9",
            userButtonPopoverCard: "bg-[#FEFEFE] dark:bg-slate-800 border-gray-200/60 dark:border-slate-700",
            userButtonPopoverActions: "text-gray-700 dark:text-gray-300",
            userButtonPopoverActionButton: "hover:bg-gray-100 dark:hover:bg-slate-700",
          },
        }}
      />
    </div>
  );
}
