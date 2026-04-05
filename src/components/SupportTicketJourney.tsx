import { Plus, Upload, Calendar } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

interface SupportTicketJourneyProps {
  isDarkMode?: boolean;
  data: any[];
  onOpenCreate: () => void;
}

export default function SupportTicketJourney({ isDarkMode, data, onOpenCreate }: SupportTicketJourneyProps) {
  const executedCount = data.filter(item => item.status === "Executed").length;
  const activeCount = data.filter(item => item.status === "Active" || item.status === "Scheduled").length;

  return (
    <section className={cn(
      "rounded-3xl p-8 shadow-sm border transition-colors duration-300 flex-1 overflow-x-auto",
      isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
    )}>
      <div className="flex items-center justify-between mb-8 min-w-[400px]">
        <h2 className={cn("text-2xl font-bold tracking-tight", isDarkMode ? "text-white" : "text-gray-900")}>Support Ticket Journey</h2>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={onOpenCreate}
            className={cn("p-2 rounded-lg transition-colors", isDarkMode ? "bg-gray-700 text-gray-400 hover:text-white" : "bg-gray-50 text-gray-400 hover:text-black")}
          >
            <Plus className="w-5 h-5" />
          </button>
          <button className={cn("p-2 rounded-lg transition-colors", isDarkMode ? "bg-gray-700 text-gray-400 hover:text-white" : "bg-gray-50 text-gray-400 hover:text-black")}>
            <Upload className="w-5 h-5" />
          </button>
          <button className={cn("p-2 rounded-lg transition-colors", isDarkMode ? "bg-gray-700 text-gray-400 hover:text-white" : "bg-gray-50 text-gray-400 hover:text-black")}>
            <Calendar className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-around gap-8 min-w-0">
        <StatusCircle 
          value={executedCount} 
          label="Executed" 
          color="bg-blue-500" 
          bgColor="bg-blue-50" 
          textColor="text-blue-600"
          isDarkMode={isDarkMode}
        />
        <StatusCircle 
          value={activeCount} 
          label="Active" 
          color="bg-red-500" 
          bgColor="bg-red-50" 
          textColor="text-red-600"
          isDarkMode={isDarkMode}
        />
      </div>
    </section>
  );
}

function StatusCircle({ value, label, color, bgColor, textColor, isDarkMode }: { value: number, label: string, color: string, bgColor: string, textColor: string, isDarkMode?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-4 group cursor-pointer">
      <div className="relative w-32 h-32 flex items-center justify-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className={cn("absolute inset-0 rounded-full opacity-20", color)}
        />
        <div className={cn("w-24 h-24 rounded-full flex items-center justify-center shadow-lg relative z-10", color)}>
          <span className="text-3xl font-bold text-white">{value}</span>
        </div>
        <div className={cn(
          "absolute -top-2 -right-2 w-8 h-8 rounded-full border-4 shadow-sm flex items-center justify-center text-xs font-bold",
          isDarkMode ? "border-gray-800" : "border-white",
          bgColor, 
          textColor
        )}>
          {value}
        </div>
      </div>
      <span className={cn("text-sm font-semibold transition-colors uppercase tracking-widest", isDarkMode ? "text-gray-500 group-hover:text-white" : "text-gray-500 group-hover:text-black")}>{label}</span>
    </div>
  );
}
