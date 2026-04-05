import { useState, useEffect } from "react";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { auth, signInWithGoogle, logout } from "./firebase";
import { LayoutDashboard, Calendar, Plus, Send, User } from "lucide-react";
import Sidebar from "./components/Sidebar";
import TopNav from "./components/TopNav";
import CustomerJourneyFlow from "./components/CustomerJourneyFlow";
import KnowledgeTable from "./components/KnowledgeTable";
import SupportTicketJourney from "./components/SupportTicketJourney";
import GenericModuleView from "./components/GenericModuleView";
import CreateModal from "./components/CreateModal";
import { cn } from "./lib/utils";
import { ToastProvider, useToast } from "./components/Toast";

type Page = 
  | "Relationship" | "Opportunities" | "Leads" | "Calendar" | "Cases" | "Reports" | "Quotes"
  | "Dashboard" | "Share" | "Upload" | "Favorites" | "Add" | "Data" | "Layers" | "Messages" | "Alerts" | "Profile" | "Notifications";

const INITIAL_DATA = {
  Relationship: [
    { id: "1", title: "Acme Corp", subtitle: "Tech Solutions", status: "Active", date: "2023-10-01", user: "Sam Frank", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam" },
    { id: "2", title: "Global Industries", subtitle: "Manufacturing", status: "Pending", date: "2023-10-05", user: "Nikki Oliver", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nikki" },
    { id: "3", title: "Starlight Inc", subtitle: "Media & Entertainment", status: "Active", date: "2023-10-02", user: "Alex Doe", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
  ],
  Opportunities: [
    { id: "1", title: "Enterprise License", subtitle: "Software Deal", status: "Negotiation", date: "2023-12-15", value: "$50,000", user: "Sam Frank", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam" },
    { id: "2", title: "Cloud Migration", subtitle: "Infrastructure", status: "Won", date: "2023-11-20", value: "$120,000", user: "Nikki Oliver", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nikki" },
    { id: "3", title: "Security Audit", subtitle: "Consulting", status: "Pending", date: "2024-01-10", value: "$15,000", user: "Alex Doe", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
  ],
  Leads: [
    { id: "1", title: "John Smith", subtitle: "CTO at TechFlow", status: "High", date: "2023-10-10", value: "Score: 95", user: "Sam Frank", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John" },
    { id: "2", title: "Sarah Connor", subtitle: "Director at Cyberdyne", status: "Medium", date: "2023-10-12", value: "Score: 78", user: "Nikki Oliver", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
    { id: "3", title: "Bruce Wayne", subtitle: "CEO at Wayne Ent", status: "High", date: "2023-10-15", value: "Score: 99", user: "Alex Doe", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bruce" },
  ],
  Calendar: [
    { id: "1", title: "Client Meeting", subtitle: "Project Kickoff", status: "Scheduled", date: "2023-10-20 10:00 AM", user: "Sam Frank", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam" },
    { id: "2", title: "Team Sync", subtitle: "Weekly Update", status: "Scheduled", date: "2023-10-21 02:00 PM", user: "Nikki Oliver", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nikki" },
    { id: "3", title: "Sales Demo", subtitle: "Product Showcase", status: "Scheduled", date: "2023-10-22 11:30 AM", user: "Alex Doe", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
  ],
  Reports: [
    { id: "1", title: "Q3 Sales Performance", subtitle: "Revenue Analysis", status: "Finalized", date: "2023-09-30", value: "Growth: +15%", user: "Sam Frank", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam" },
    { id: "2", title: "Lead Conversion Rate", subtitle: "Marketing ROI", status: "Draft", date: "2023-10-05", value: "Rate: 12.5%", user: "Nikki Oliver", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nikki" },
    { id: "3", title: "Customer Retention", subtitle: "Churn Analysis", status: "Finalized", date: "2023-10-02", value: "Churn: 2.1%", user: "Alex Doe", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
  ],
  Quotes: [
    { id: "1", title: "QT-2023-001", subtitle: "Hardware Refresh", status: "Sent", date: "2023-10-01", value: "$45,000", user: "Sam Frank", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam" },
    { id: "2", title: "QT-2023-002", subtitle: "Software Subscription", status: "Accepted", date: "2023-10-05", value: "$12,000", user: "Nikki Oliver", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nikki" },
    { id: "3", title: "QT-2023-003", subtitle: "Consulting Services", status: "Draft", date: "2023-10-02", value: "$8,500", user: "Alex Doe", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
  ],
  Messages: [
    { id: "1", title: "New Inquiry", subtitle: "From Acme Corp", status: "Unread", date: "10 mins ago", user: "Sam Frank", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam" },
    { id: "2", title: "Project Update", subtitle: "Regarding Sprint 4", status: "Read", date: "2 hours ago", user: "Nikki Oliver", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nikki" },
  ],
  Notifications: [
    { id: "1", title: "System Update", subtitle: "Version 2.4 released", status: "New", date: "1 hour ago", user: "System", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=System" },
    { id: "2", title: "Security Alert", subtitle: "New login detected", status: "Urgent", date: "5 hours ago", user: "Security", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Security" },
  ],
  Cases: [
    { id: "1", title: "Design Sprint", subtitle: "Project Planning", status: "Executed", date: "2023-09-30 01:12", user: "Sam Frank", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam" },
    { id: "2", title: "Meeting Lead", subtitle: "Sales Call", status: "Scheduled", date: "2023-10-05 09:00", user: "Nikki Oliver", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nikki" },
    { id: "3", title: "Project Review", subtitle: "Quality Check", status: "Completed", date: "2023-10-02 14:30", user: "Alex Doe", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
  ],
  Share: [],
  Upload: [],
  Favorites: [],
  Add: [],
  Data: [],
  Layers: [],
  Alerts: []
};

function DashboardContent({ activePage, isDarkMode, onPageChange, data, onOpenCreate }: { activePage: Page, isDarkMode: boolean, onPageChange: (p: Page) => void, data: any, onOpenCreate: () => void }) {
  const { addToast } = useToast();

  const handleAction = (action: string) => {
    addToast(`${action} action triggered (Simulated)`);
  };

  const moduleData = (data as any)[activePage] || [];

  switch (activePage) {
    case "Cases":
    case "Dashboard":
      return (
        <div className="space-y-8">
          <CustomerJourneyFlow isDarkMode={isDarkMode} />
          <div className="flex flex-col xl:flex-row gap-8">
            <KnowledgeTable isDarkMode={isDarkMode} data={moduleData} onOpenCreate={onOpenCreate} />
            <SupportTicketJourney isDarkMode={isDarkMode} data={moduleData} onOpenCreate={onOpenCreate} />
          </div>
        </div>
      );
    case "Relationship":
      return <GenericModuleView title="Relationship" isDarkMode={isDarkMode} data={moduleData} columns={["Company", "Status", "Last Contact", "Assigned User"]} onOpenCreate={onOpenCreate} />;
    case "Opportunities":
      return <GenericModuleView title="Opportunities" isDarkMode={isDarkMode} data={moduleData} columns={["Opportunity", "Stage", "Close Date", "Value", "Owner"]} onOpenCreate={onOpenCreate} />;
    case "Leads":
      return <GenericModuleView title="Leads" isDarkMode={isDarkMode} data={moduleData} columns={["Lead Name", "Priority", "Created", "Score", "Owner"]} onOpenCreate={onOpenCreate} />;
    case "Calendar":
      return <GenericModuleView title="Calendar" isDarkMode={isDarkMode} data={moduleData} columns={["Event", "Status", "Date & Time", "Host"]} onOpenCreate={onOpenCreate} />;
    case "Reports":
      return <GenericModuleView title="Reports" isDarkMode={isDarkMode} data={moduleData} columns={["Report Name", "Status", "Generated", "Metric", "Author"]} onOpenCreate={onOpenCreate} />;
    case "Quotes":
      return <GenericModuleView title="Quotes" isDarkMode={isDarkMode} data={moduleData} columns={["Quote ID", "Status", "Expiry", "Amount", "Created By"]} onOpenCreate={onOpenCreate} />;
    case "Messages":
      return <GenericModuleView title="Messages" isDarkMode={isDarkMode} data={moduleData} columns={["Subject", "Status", "Received", "Sender"]} onOpenCreate={onOpenCreate} />;
    case "Notifications":
      return <GenericModuleView title="Notifications" isDarkMode={isDarkMode} data={moduleData} columns={["Alert", "Type", "Time", "Source"]} onOpenCreate={onOpenCreate} />;
    case "Profile":
      return (
        <div className={cn(
          "rounded-3xl p-8 shadow-sm border transition-colors duration-300",
          isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
        )}>
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className={cn("text-2xl font-bold", isDarkMode ? "text-white" : "text-gray-900")}>Felix Adam</h2>
              <p className="text-gray-500">Senior Account Manager</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className={cn("font-semibold", isDarkMode ? "text-gray-300" : "text-gray-700")}>Personal Information</h3>
              <div className="space-y-2">
                <p className="text-sm text-gray-500">Email: felix.adam@sugarcrm.com</p>
                <p className="text-sm text-gray-500">Phone: +1 (555) 000-1234</p>
                <p className="text-sm text-gray-500">Location: San Francisco, CA</p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className={cn("font-semibold", isDarkMode ? "text-gray-300" : "text-gray-700")}>Account Settings</h3>
              <div className="space-y-2">
                <button className="text-sm text-blue-500 hover:underline">Change Password</button>
                <br />
                <button className="text-sm text-blue-500 hover:underline">Notification Preferences</button>
              </div>
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className={cn(
          "flex flex-col items-center justify-center h-[60vh] rounded-3xl border border-dashed transition-colors duration-300",
          isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
        )}>
          <div className="text-center space-y-4">
            <div className={cn(
              "w-20 h-20 rounded-full flex items-center justify-center mx-auto",
              isDarkMode ? "bg-gray-700" : "bg-gray-50"
            )}>
              <span className="text-4xl">📁</span>
            </div>
            <h2 className={cn("text-2xl font-bold", isDarkMode ? "text-white" : "text-gray-800")}>{activePage}</h2>
            <p className={cn("max-w-xs mx-auto", isDarkMode ? "text-gray-400" : "text-gray-500")}>
              This is the dummy view for the {activePage} module. All features are currently being simulated with placeholder data.
            </p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => onPageChange("Cases")}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-colors",
                  isDarkMode ? "bg-white text-black hover:bg-gray-200" : "bg-black text-white hover:bg-gray-800"
                )}
              >
                Back to Dashboard
              </button>
              <button 
                onClick={onOpenCreate}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium border transition-colors",
                  isDarkMode ? "border-gray-600 text-white hover:bg-gray-700" : "border-gray-200 text-black hover:bg-gray-50"
                )}
              >
                Create New
              </button>
            </div>
          </div>
        </div>
      );
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<Page>("Cases");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [data, setData] = useState(INITIAL_DATA);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleCreate = (newItem: any) => {
    setData(prev => ({
      ...prev,
      [activePage]: [newItem, ...(prev as any)[activePage] || []]
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
        <div className="max-w-md w-full bg-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-700 text-center space-y-8">
          <div className="space-y-2">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto rotate-45 mb-6">
              <div className="w-8 h-8 border-4 border-black rotate-45" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">sugarcrm</h1>
            <p className="text-gray-400">Welcome back! Please sign in to continue.</p>
          </div>
          
          <button
            onClick={signInWithGoogle}
            className="w-full flex items-center justify-center gap-3 bg-white text-black py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/layout/google.svg" alt="Google" className="w-6 h-6" />
            Sign in with Google
          </button>
          
          <p className="text-xs text-gray-500">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    );
  }

  return (
    <ToastProvider>
      <div className={cn(
        "flex flex-col md:flex-row min-h-screen transition-colors duration-300 font-sans",
        isDarkMode ? "bg-gray-900 text-white" : "bg-[#f3f4f6] text-gray-900"
      )}>
        <Sidebar 
          activePage={activePage} 
          onPageChange={(p) => {
            setActivePage(p);
            setIsSidebarOpen(false);
          }} 
          isDarkMode={isDarkMode} 
          onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        
        <div className="flex-1 flex flex-col min-w-0">
          <TopNav 
            activePage={activePage} 
            onPageChange={setActivePage} 
            isDarkMode={isDarkMode} 
            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          />
          
          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            <div className={cn(
              "transition-opacity duration-300",
              isDarkMode ? "opacity-90" : "opacity-100"
            )}>
              <DashboardContent 
                activePage={activePage} 
                isDarkMode={isDarkMode} 
                onPageChange={setActivePage} 
                data={data}
                onOpenCreate={() => setIsCreateModalOpen(true)}
              />
            </div>
          </main>
          
          {/* Mobile Bottom Nav */}
          <div className={cn(
            "md:hidden h-16 border-t flex items-center justify-around px-2 sticky bottom-0 z-40 transition-colors duration-300",
            isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
          )}>
            {[
              { icon: LayoutDashboard, label: "Dashboard", page: "Cases" },
              { icon: Calendar, label: "Calendar", page: "Calendar" },
              { icon: Plus, label: "Add", page: "Add" },
              { icon: Send, label: "Messages", page: "Messages" },
              { icon: User, label: "Profile", page: "Profile" }
            ].map((item, i) => (
              <button
                key={i}
                onClick={() => setActivePage(item.page as any)}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 transition-colors",
                  activePage === item.page || (activePage === "Cases" && item.page === "Cases")
                    ? (isDarkMode ? "text-white" : "text-black")
                    : "text-gray-400"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <CreateModal 
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreate}
          title={activePage}
          isDarkMode={isDarkMode}
        />
      </div>
    </ToastProvider>
  );
}
