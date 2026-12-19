import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "p-2 rounded-full transition-colors duration-300",
        "hover:bg-primary/10"
      )}
    >
      {isDarkMode ? (
        <Moon className="h-6 w-6 text-blue-900 drop-shadow-[0_0_8px_rgba(255,222,0,0.8)] animate-pulse pulse-glow " />
      ) : (
        <Sun className="h-6 w-6 text-yellow-600  animate-pulse  animate-[sun-glow_2s_ease-in-out_infinite] " />
      )}
    </button>
  );
};
