import React from "react";
import { 
  User, 
  CheckCircle2, 
  Calendar, 
  Plus, 
  Upload, 
  MoreHorizontal,
  ArrowRight,
  Clock,
  MessageSquare,
  FileText
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

const avatars = [
  { seed: "1", count: 2, color: "bg-blue-100 text-blue-600" },
  { seed: "2", count: 3, color: "bg-purple-100 text-purple-600" },
  { seed: "3", count: 2, color: "bg-pink-100 text-pink-600" },
  { seed: "4", count: 1, color: "bg-red-100 text-red-600" },
  { seed: "5", count: 1, color: "bg-orange-100 text-orange-600" },
  { seed: "6", count: 1, color: "bg-yellow-100 text-yellow-600" },
  { seed: "7", count: 1, color: "bg-green-100 text-green-600" },
  { seed: "8", count: 1, color: "bg-teal-100 text-teal-600" },
];

export default function CustomerJourneyFlow({ isDarkMode }: { isDarkMode?: boolean }) {
  return (
    <section className={cn(
      "rounded-3xl p-4 md:p-8 shadow-sm border transition-colors duration-300 overflow-x-auto",
      isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
    )}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
        <h2 className={cn("text-2xl font-bold tracking-tight", isDarkMode ? "text-white" : "text-gray-900")}>Customer Journeys</h2>
        
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            {avatars.map((avatar, i) => (
              <div key={i} className="relative group cursor-pointer">
                <div className={cn("w-8 h-8 md:w-10 md:h-10 rounded-full border-2 overflow-hidden shadow-sm", isDarkMode ? "border-gray-700" : "border-white")}>
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatar.seed}`} 
                    alt="Avatar" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className={cn(
                  "absolute -bottom-1 -right-1 w-4 h-4 md:w-5 md:h-5 rounded-full flex items-center justify-center text-[8px] md:text-[10px] font-bold border-2 shadow-sm",
                  isDarkMode ? "border-gray-800" : "border-white",
                  avatar.color
                )}>
                  {avatar.count}
                </span>
              </div>
            ))}
            <button className={cn(
              "w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-dashed flex items-center justify-center transition-all",
              isDarkMode ? "border-gray-700 text-gray-500 hover:border-gray-500 hover:text-gray-300" : "border-gray-200 text-gray-400 hover:border-gray-400 hover:text-gray-600"
            )}>
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto lg:ml-0">
            <button className={cn("p-2 rounded-lg transition-colors", isDarkMode ? "bg-gray-700 text-gray-400 hover:text-white" : "bg-gray-50 text-gray-400 hover:text-black")}>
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Case Allocation */}
        <div className="space-y-6">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Case Allocation</h3>
          <JourneyCard 
            icon={<User className="w-4 h-4" />}
            title="Allocate Case to User"
            subtitle="Identify issue category"
            status="completed"
            isDarkMode={isDarkMode}
          />
          <JourneyCard 
            icon={<CheckCircle2 className="w-4 h-4" />}
            title="Acknowledge Case receipt to customer"
            subtitle="Identify issue severity"
            status="pending"
            isDarkMode={isDarkMode}
          />
        </div>

        {/* Column 2: Issue Identification */}
        <div className="space-y-6">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Issue Identification</h3>
          <div className="space-y-4">
            <SmallCard title="Identify Issue Category" isDarkMode={isDarkMode} />
            <SmallCard title="Identify Issue Severity" isDarkMode={isDarkMode} />
            <SmallCard title="Identify Issue Impact" isDarkMode={isDarkMode} />
            <SmallCard title="Allocate to Resolution Team" hasMore isDarkMode={isDarkMode} />
            <SmallCard title="Advise Customer of Resolution estimate" hasMore isDarkMode={isDarkMode} />
          </div>
        </div>

        {/* Column 3: Technical Resolution */}
        <div className="space-y-6">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Technical Resolution</h3>
          <div className="space-y-4">
            <SmallCard title="Identify Issue Dependencies" hasPlus isDarkMode={isDarkMode} />
            <SmallCard title="Identify Issue Resolution" hasPlus isDarkMode={isDarkMode} />
            <SmallCard title="Estimate Resolution Time" hasMore isUser isDarkMode={isDarkMode} />
            <SmallCard title="Advise Customer of Resolution Estimate" hasMore isUser isDarkMode={isDarkMode} />
            <SmallCard title="Advise Customer Issue Resolved" hasPlus isDarkMode={isDarkMode} />
          </div>
        </div>

        {/* Column 4: New Tasks */}
        <div className="space-y-6">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">New Tasks</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className={cn(
              "p-4 rounded-2xl flex flex-col justify-between aspect-square shadow-lg transition-colors",
              isDarkMode ? "bg-white text-black" : "bg-black text-white"
            )}>
              <span className="text-xs font-medium opacity-70">Request Processing</span>
              <ArrowRight className="w-5 h-5 self-end" />
            </div>
            <TaskCard title="Problem Resolution" isDarkMode={isDarkMode} />
            <TaskCard title="Customer Communication" isDarkMode={isDarkMode} />
            <TaskCard title="Testing and Verification" isDarkMode={isDarkMode} />
            <TaskCard title="Customer Notification" isDarkMode={isDarkMode} />
            <TaskCard title="Customer Satisfaction" isDarkMode={isDarkMode} />
          </div>
        </div>
      </div>
    </section>
  );
}

function JourneyCard({ icon, title, subtitle, status, isDarkMode }: { icon: React.ReactNode, title: string, subtitle: string, status: 'completed' | 'pending', isDarkMode?: boolean }) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className={cn(
        "rounded-2xl p-4 border relative group transition-colors",
        isDarkMode ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-100"
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-10 h-10 rounded-full border flex items-center justify-center shadow-sm", isDarkMode ? "bg-gray-600 border-gray-500" : "bg-white border-gray-100")}>
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
            alt="User" 
            className="w-8 h-8 rounded-full"
          />
        </div>
        <div className="flex gap-2">
          <CheckCircle2 className={cn("w-4 h-4", status === 'completed' ? "text-green-500" : "text-gray-300")} />
          <Calendar className="w-4 h-4 text-gray-300" />
        </div>
      </div>
      <p className={cn("text-sm font-medium leading-tight mb-1", isDarkMode ? "text-white" : "text-gray-800")}>{title}</p>
      <p className="text-xs text-gray-400">{subtitle}</p>
    </motion.div>
  );
}

function SmallCard({ title, hasMore, hasPlus, isUser, isDarkMode }: { title: string, hasMore?: boolean, hasPlus?: boolean, isUser?: boolean, isDarkMode?: boolean }) {
  return (
    <div className={cn(
      "rounded-xl p-3 border flex items-center justify-between group transition-all cursor-pointer",
      isDarkMode 
        ? "bg-gray-700 border-gray-600 hover:bg-gray-600 hover:shadow-sm" 
        : "bg-gray-50 border-gray-100 hover:bg-white hover:shadow-sm"
    )}>
      <div className="flex items-center gap-3">
        {isUser ? (
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" 
            alt="User" 
            className={cn("w-6 h-6 rounded-full border shadow-sm", isDarkMode ? "border-gray-500" : "border-white")}
          />
        ) : hasPlus ? (
          <Plus className="w-4 h-4 text-gray-400" />
        ) : (
          <div className={cn("w-6 h-6 rounded-full border flex items-center justify-center", isDarkMode ? "bg-gray-600 border-gray-500" : "bg-white border-gray-100")}>
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" 
              alt="User" 
              className="w-4 h-4 rounded-full"
            />
          </div>
        )}
        <span className={cn("text-xs font-medium", isDarkMode ? "text-gray-300" : "text-gray-700")}>{title}</span>
      </div>
      <div className="flex gap-2">
        {hasMore && <MoreHorizontal className="w-4 h-4 text-gray-300" />}
        <CheckCircle2 className="w-4 h-4 text-gray-300 group-hover:text-green-500 transition-colors" />
        <Calendar className="w-4 h-4 text-gray-300" />
      </div>
    </div>
  );
}

function TaskCard({ title, isDarkMode }: { title: string, isDarkMode?: boolean }) {
  return (
    <div className={cn(
      "rounded-2xl p-4 border flex flex-col justify-between aspect-square transition-all cursor-pointer group",
      isDarkMode 
        ? "bg-gray-700 border-gray-600 hover:bg-gray-600 hover:shadow-sm" 
        : "bg-gray-50 border-gray-100 hover:bg-white hover:shadow-sm"
    )}>
      <span className={cn("text-xs font-medium transition-colors", isDarkMode ? "text-gray-400 group-hover:text-white" : "text-gray-600 group-hover:text-black")}>{title}</span>
      <div className={cn("w-6 h-6 rounded-full border flex items-center justify-center self-end opacity-0 group-hover:opacity-100 transition-opacity", isDarkMode ? "bg-gray-500 border-gray-400" : "bg-white border-gray-100")}>
        <ArrowRight className={cn("w-3 h-3", isDarkMode ? "text-white" : "text-gray-400")} />
      </div>
    </div>
  );
}
