import { useEffect, useState } from "react";
import LoginModal from "./LoginModal";
import { Button } from "@/components/ui/button";
import { Sun, Moon, User } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { SidebarTrigger } from "./ui/sidebar";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // ✅ Load theme + user on mount
  useEffect(() => {
    const isDark = localStorage.getItem("theme") === "dark";
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);

    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  // ✅ Theme toggle
  const toggleTheme = () => {
    const isDark = !darkMode;
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  // ✅ Handle login
  const handleLogin = (data: { username: string; email: string }) => {
    localStorage.setItem("user", JSON.stringify(data));
    setUser(data);
    setModalOpen(false);
  };

  // ✅ Handle logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // ✅ Function for showing first letter
  const getInitial = () => {
    if (user?.username) return user.username.charAt(0).toUpperCase();
    if (user?.email) return user.email.charAt(0).toUpperCase();
    return null;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur shadow-md">
      <div className="flex items-center justify-between px-4 py-3 md:px-6">

        {/* ✅ Left: Sidebar + Logo */}
        <div className="flex items-center gap-3">
          <SidebarTrigger />
          <span className="text-xl font-bold tracking-tight">
            <span className="text-primary">Popyee</span>
          </span>
        </div>

        {/* ✅ Right Controls */}
        <div className="flex items-center gap-4">

          {/* ✅ Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="hover:bg-muted"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {/* ✅ Auth */}
          {!user ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setModalOpen(true)}
            >
              Sign In
            </Button>
          ) : (
            <div className="flex items-center gap-3">

              {/* ✅ DARK AVATAR */}
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.image} alt="User" />

                <AvatarFallback className="
                  bg-black 
                  text-white 
                  dark:bg-white 
                  dark:text-black 
                  font-semibold
                ">
                  {getInitial() || <User className="h-4 w-4" />}
                </AvatarFallback>
              </Avatar>

              <Button
                size="sm"
                variant="outline"
                onClick={handleLogout}
              >
                Sign Out
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* ✅ Login Modal */}
      <LoginModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onLogin={handleLogin}
      />
    </header>
  );
}
