import { 
  LayoutDashboard, 
  Share2, 
  Upload, 
  Star, 
  Plus, 
  Database, 
  Layers, 
  Calendar, 
  Send, 
  AlertCircle, 
  Moon, 
  Sun,
  ChevronLeft,
  LogOut
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { logout } from "../firebase";
import { useToast } from "./Toast";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Share2, label: "Share" },
  { icon: Upload, label: "Upload" },
  { icon: Star, label: "Favorites" },
  { icon: Plus, label: "Add" },
  { icon: Database, label: "Data" },
  { icon: Layers, label: "Layers" },
  { icon: Calendar, label: "Calendar" },
  { icon: Send, label: "Messages" },
  { icon: AlertCircle, label: "Alerts" },
];

interface SidebarProps {
  activePage: string;
  onPageChange: (page: any) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ activePage, onPageChange, isDarkMode, onToggleDarkMode, isOpen, onClose }: SidebarProps) {
  const { addToast } = useToast();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 md:hidden"
          onClick={onClose}
        />
      )}

      <aside className={cn(
        "fixed md:sticky top-0 left-0 z-50 h-screen w-64 md:w-16 flex flex-col items-center py-4 border-r transition-all duration-300 shrink-0",
        isDarkMode ? "bg-gray-800 border-gray-700" : "bg-[#f3f4f6] border-gray-200",
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="flex items-center justify-between w-full px-4 mb-6 md:justify-center md:px-0">
          <div className="flex items-center gap-2 md:hidden">
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
              isDarkMode ? "bg-white" : "bg-black"
            )}>
              <div className={cn(
                "w-4 h-4 border-2 rotate-45",
                isDarkMode ? "border-black" : "border-white"
              )} />
            </div>
            <span className={cn("font-bold text-xl tracking-tight", isDarkMode ? "text-white" : "text-black")}>sugarcrm</span>
          </div>
          <div 
            onClick={onClose || (() => addToast("Sidebar collapsed (Simulated)"))}
            className={cn(
              "p-2 rounded-lg shadow-sm cursor-pointer transition-colors",
              isDarkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-white hover:bg-gray-50"
            )}
          >
            <ChevronLeft className={cn("w-4 h-4", isDarkMode ? "text-gray-300" : "text-gray-500")} />
          </div>
        </div>
        
        <nav className="flex-1 flex flex-col gap-4 w-full px-2 md:items-center">
          {sidebarItems.map((item, index) => {
            const isActive = activePage === item.label || (activePage === "Cases" && item.label === "Dashboard");
            return (
              <button
                key={index}
                onClick={() => {
                  onPageChange(item.label as any);
                  addToast(`Navigated to ${item.label}`);
                }}
                className={cn(
                  "flex items-center gap-4 p-2 rounded-lg transition-all duration-200 group relative w-full md:w-auto md:justify-center",
                  isActive 
                    ? (isDarkMode ? "bg-white text-black" : "bg-white shadow-sm text-black") 
                    : (isDarkMode ? "text-gray-500 hover:text-gray-300 hover:bg-gray-700" : "text-gray-400 hover:text-gray-600 hover:bg-gray-100")
                )}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                <span className="text-sm font-medium md:hidden">{item.label}</span>
                <span className="hidden md:block absolute left-14 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-4 pb-4 w-full px-2 md:items-center">
          <button 
            onClick={async () => {
              await logout();
              addToast("Logged out successfully");
            }}
            className={cn(
              "flex items-center gap-4 p-2 transition-colors rounded-lg w-full md:w-auto md:justify-center",
              isDarkMode ? "text-gray-400 hover:text-red-400" : "text-gray-400 hover:text-red-500"
            )}
            title="Logout"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span className="text-sm font-medium md:hidden">Logout</span>
          </button>
          <div className="flex flex-row md:flex-col gap-4 justify-center">
            <button 
              onClick={onToggleDarkMode}
              className={cn(
                "p-2 transition-colors rounded-lg",
                !isDarkMode ? "text-gray-400 hover:text-gray-600" : "text-gray-500 hover:text-gray-300"
              )}
            >
              <Moon className="w-5 h-5" />
            </button>
            <button 
              onClick={onToggleDarkMode}
              className={cn(
                "p-2 rounded-lg shadow-lg transition-all",
                isDarkMode ? "bg-white text-black" : "bg-black text-white"
              )}
            >
              <Sun className="w-5 h-5" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
