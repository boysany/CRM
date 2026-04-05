import { cn } from "@/src/lib/utils";
import { Star, MoreHorizontal, Plus, Upload, Calendar as CalendarIcon, Filter, Download } from "lucide-react";

interface ModuleData {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  date: string;
  value?: string;
  user: string;
  avatar: string;
}

interface GenericModuleViewProps {
  title: string;
  isDarkMode: boolean;
  data: ModuleData[];
  columns: string[];
  onOpenCreate: () => void;
}

export default function GenericModuleView({ title, isDarkMode, data, columns, onOpenCreate }: GenericModuleViewProps) {
  return (
    <section className={cn(
      "rounded-3xl p-8 shadow-sm border transition-colors duration-300 flex-1 overflow-x-auto",
      isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
    )}>
      <div className="flex items-center justify-between mb-8 min-w-[800px]">
        <div className="space-y-1">
          <h2 className={cn("text-2xl font-bold tracking-tight", isDarkMode ? "text-white" : "text-gray-900")}>{title}</h2>
          <p className="text-sm text-gray-500">Manage and track your {title.toLowerCase()} records</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors",
            isDarkMode ? "bg-gray-700 border-gray-600 text-gray-300 hover:text-white" : "bg-gray-50 border-gray-100 text-gray-600 hover:text-black"
          )}>
            <Filter className="w-3.5 h-3.5" />
            Filter
          </div>
          <div className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors",
            isDarkMode ? "bg-gray-700 border-gray-600 text-gray-300 hover:text-white" : "bg-gray-50 border-gray-100 text-gray-600 hover:text-black"
          )}>
            <Download className="w-3.5 h-3.5" />
            Export
          </div>
          <div className="h-6 w-px bg-gray-200 mx-2" />
          <button 
            onClick={onOpenCreate}
            className={cn("p-2 rounded-lg transition-colors", isDarkMode ? "bg-gray-700 text-gray-400 hover:text-white" : "bg-gray-50 text-gray-400 hover:text-black")}
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="min-w-[800px]">
        <table className="w-full text-left">
          <thead>
            <tr className={cn("text-xs font-semibold uppercase tracking-wider border-b", isDarkMode ? "text-gray-500 border-gray-700" : "text-gray-400 border-gray-50")}>
              <th className="pb-4 w-8"></th>
              {columns.map((col) => (
                <th key={col} className="pb-4 px-4">{col}</th>
              ))}
              <th className="pb-4 w-8"></th>
            </tr>
          </thead>
          <tbody className={cn("divide-y", isDarkMode ? "divide-gray-700" : "divide-gray-50")}>
            {data.map((row) => (
              <tr key={row.id} className={cn("group transition-colors", isDarkMode ? "hover:bg-gray-700/50" : "hover:bg-gray-50")}>
                <td className="py-4">
                  <Star className="w-4 h-4 text-gray-300 group-hover:text-yellow-400 transition-colors cursor-pointer" />
                </td>
                <td className="py-4 px-4">
                  <div className="flex flex-col">
                    <span className={cn("text-sm font-semibold", isDarkMode ? "text-gray-200" : "text-gray-800")}>{row.title}</span>
                    <span className="text-xs text-gray-500">{row.subtitle}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className={cn(
                    "text-[10px] font-bold uppercase px-2 py-1 rounded-full",
                    row.status === "Active" || row.status === "Won" || row.status === "High" ? "bg-green-100 text-green-600" :
                    row.status === "Pending" || row.status === "Negotiation" ? "bg-orange-100 text-orange-600" :
                    "bg-blue-100 text-blue-600"
                  )}>
                    {row.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-xs text-gray-500">{row.date}</span>
                </td>
                {row.value && (
                  <td className="py-4 px-4">
                    <span className={cn("text-sm font-mono font-medium", isDarkMode ? "text-gray-300" : "text-gray-700")}>{row.value}</span>
                  </td>
                )}
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <img src={row.avatar} alt={row.user} className={cn("w-6 h-6 rounded-full border shadow-sm", isDarkMode ? "border-gray-600" : "border-white")} />
                    <span className={cn("text-xs font-medium", isDarkMode ? "text-gray-400" : "text-gray-700")}>{row.user}</span>
                  </div>
                </td>
                <td className="py-4">
                  <button className="p-1 text-gray-300 hover:text-gray-500 transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
