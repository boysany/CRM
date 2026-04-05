import { Search, Mail, Bell, User, Menu } from "lucide-react";
import { cn } from "@/src/lib/utils";

import { useToast } from "./Toast";

const navItems = [
  "Relationship",
  "Opportunities",
  "Leads",
  "Calendar",
  "Cases",
  "Reports",
  "Quotes"
] as const;

type Page = 
  | "Relationship" | "Opportunities" | "Leads" | "Calendar" | "Cases" | "Reports" | "Quotes"
  | "Dashboard" | "Share" | "Upload" | "Favorites" | "Add" | "Data" | "Layers" | "Messages" | "Alerts" | "Profile" | "Notifications";

interface TopNavProps {
  activePage: Page;
  onPageChange: (page: Page) => void;
  isDarkMode: boolean;
  onToggleSidebar?: () => void;
}

export default function TopNav({ activePage, onPageChange, isDarkMode, onToggleSidebar }: TopNavProps) {
  const { addToast } = useToast();

  return (
    <header className={cn(
      "h-16 border-b flex items-center justify-between px-4 md:px-6 sticky top-0 z-40 transition-colors duration-300",
      isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
    )}>
      <div className="flex items-center gap-4 md:gap-12">
        {/* Hamburger Menu for Mobile */}
        <button 
          onClick={onToggleSidebar}
          className={cn(
            "p-2 rounded-lg md:hidden transition-colors",
            isDarkMode ? "hover:bg-gray-700 text-gray-300" : "hover:bg-gray-100 text-gray-600"
          )}
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-2 cursor-pointer" onClick={() => {
          onPageChange("Cases");
          addToast("Navigated to Dashboard");
        }}>
          <div className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
            isDarkMode ? "bg-white" : "bg-black"
          )}>
            <div className={cn(
              "w-4 h-4 border-2 rotate-45",
              isDarkMode ? "border-black" : "border-white"
            )} />
          </div>
          <span className={cn("font-bold text-lg md:text-xl tracking-tight", isDarkMode ? "text-white" : "text-black")}>sugarcrm</span>
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => {
                onPageChange(item);
                addToast(`Navigated to ${item}`);
              }}
              className={cn(
                "text-sm font-medium transition-all relative py-2",
                item === activePage 
                  ? (isDarkMode ? "text-black bg-white px-4 rounded-full" : "text-white bg-black px-4 rounded-full") 
                  : (isDarkMode ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-black")
              )}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className={cn(
          "hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border transition-colors",
          isDarkMode ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-100"
        )}>
          <Search className="w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            onKeyDown={(e) => e.key === 'Enter' && addToast(`Searching for: ${e.currentTarget.value}`)}
            className={cn(
              "bg-transparent border-none outline-none text-sm w-24 md:w-32 focus:w-48 transition-all",
              isDarkMode ? "text-white placeholder-gray-500" : "text-black placeholder-gray-400"
            )}
          />
        </div>
        
        <div className="flex items-center gap-1 md:gap-2">
          <button 
            onClick={() => {
              onPageChange("Messages" as any);
              addToast("Opening Messages");
            }}
            className={cn(
              "p-2 transition-colors relative",
              activePage === "Messages" ? (isDarkMode ? "text-white bg-gray-700 rounded-lg" : "text-black bg-gray-100 rounded-lg") : (isDarkMode ? "text-gray-400 hover:text-white" : "text-gray-400 hover:text-black")
            )}
          >
            <Mail className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>
          <button 
            onClick={() => {
              onPageChange("Notifications" as any);
              addToast("Opening Notifications");
            }}
            className={cn(
              "p-2 transition-colors",
              activePage === "Notifications" ? (isDarkMode ? "text-white bg-gray-700 rounded-lg" : "text-black bg-gray-100 rounded-lg") : (isDarkMode ? "text-gray-400 hover:text-white" : "text-gray-400 hover:text-black")
            )}
          >
            <Bell className="w-5 h-5" />
          </button>
          <div 
            onClick={() => {
              onPageChange("Profile" as any);
              addToast("Opening Profile Settings");
            }}
            className={cn(
              "w-8 h-8 rounded-full overflow-hidden border cursor-pointer hover:ring-2 transition-all",
              activePage === "Profile" ? "ring-2 ring-blue-500" : (isDarkMode ? "border-gray-600 ring-white/10" : "border-gray-200 ring-black/5")
            )}
          >
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
