import { Star, Plus, Upload, Calendar, MoreHorizontal } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface KnowledgeTableProps {
  isDarkMode?: boolean;
  data: any[];
  onOpenCreate: () => void;
}

export default function KnowledgeTable({ isDarkMode, data, onOpenCreate }: KnowledgeTableProps) {
  return (
    <section className={cn(
      "rounded-3xl p-8 shadow-sm border transition-colors duration-300 flex-1 overflow-x-auto",
      isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
    )}>
      <div className="flex items-center justify-between mb-8 min-w-[600px]">
        <h2 className={cn("text-2xl font-bold tracking-tight", isDarkMode ? "text-white" : "text-gray-900")}>Suggested Knowledge</h2>
        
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

      <div className="min-w-[600px]">
        <table className="w-full text-left">
          <thead>
            <tr className={cn("text-xs font-semibold uppercase tracking-wider border-b", isDarkMode ? "text-gray-500 border-gray-700" : "text-gray-400 border-gray-50")}>
              <th className="pb-4 w-8"></th>
              <th className="pb-4 px-4">Subject</th>
              <th className="pb-4 px-4">Status</th>
              <th className="pb-4 px-4">Date</th>
              <th className="pb-4 px-4">Assigned User</th>
            </tr>
          </thead>
          <tbody className={cn("divide-y", isDarkMode ? "divide-gray-700" : "divide-gray-50")}>
            {data.map((row, i) => (
              <tr key={i} className={cn("group transition-colors", isDarkMode ? "hover:bg-gray-700/50" : "hover:bg-gray-50")}>
                <td className="py-4">
                  <Star className="w-4 h-4 text-gray-300 group-hover:text-yellow-400 transition-colors cursor-pointer" />
                </td>
                <td className="py-4 px-4">
                  <div className="flex flex-col">
                    <span className={cn("text-sm font-medium", isDarkMode ? "text-gray-200" : "text-gray-800")}>{row.title}</span>
                    <span className="text-xs text-gray-500">{row.subtitle}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className={cn(
                    "text-[10px] font-bold uppercase px-2 py-1 rounded-full",
                    row.status === "Executed" || row.status === "Won" ? "bg-blue-100 text-blue-600" :
                    row.status === "Scheduled" || row.status === "Pending" ? "bg-orange-100 text-orange-600" :
                    "bg-green-100 text-green-600"
                  )}>
                    {row.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-xs text-gray-500">{row.date}</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <img src={row.avatar} alt={row.user} className={cn("w-6 h-6 rounded-full border shadow-sm", isDarkMode ? "border-gray-600" : "border-white")} />
                    <span className={cn("text-xs font-medium", isDarkMode ? "text-gray-400" : "text-gray-700")}>{row.user}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
