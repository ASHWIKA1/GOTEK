import { useState, useRef, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  Bell, 
  BarChart2, 
  Settings, 
  HelpCircle, 
  LogOut,
  Search,
  Truck,
  CheckCircle2,
  AlertCircle,
  Info,
  Check
} from "lucide-react";
import { cn } from "../lib/utils";
import { useAppContext } from "../context/AppContext";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Orders", href: "/orders", icon: Package },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Reports", href: "/reports", icon: BarChart2 },
];

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useAppContext();
  const unreadCount = notifications.filter(n => !n.read).length;
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    navigate("/track");
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <Truck className="h-6 w-6 text-slate-900 mr-2" />
          <span className="text-xl font-bold tracking-tight text-slate-900">LogiTrack</span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200",
                  isActive 
                    ? "bg-slate-900 text-white shadow-sm" 
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <item.icon className={cn("mr-3 h-4 w-4", isActive ? "text-white" : "text-slate-400")} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-1">
          <Link to="/settings" className={cn("flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200", location.pathname === "/settings" ? "bg-slate-900 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")}>
            <Settings className={cn("mr-3 h-4 w-4", location.pathname === "/settings" ? "text-white" : "text-slate-400")} />
            Settings
          </Link>
          <Link to="/support" className={cn("flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200", location.pathname === "/support" ? "bg-slate-900 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")}>
            <HelpCircle className={cn("mr-3 h-4 w-4", location.pathname === "/support" ? "text-white" : "text-slate-400")} />
            Support
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center px-3 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50 transition-colors">
            <LogOut className="mr-3 h-4 w-4 text-red-500" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="flex-1 max-w-2xl">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
              <input 
                type="text" 
                placeholder="Search orders, customers, tracking IDs..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-transparent rounded-md text-sm focus:bg-white focus:border-slate-300 focus:ring-4 focus:ring-slate-100 outline-none transition-all"
              />
            </div>
          </div>
          <div className="flex items-center space-x-5 ml-4">
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-rose-500 border-2 border-white text-[8px] font-bold text-white flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-50">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <h3 className="font-semibold text-slate-900">Notifications</h3>
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllNotificationsAsRead}
                        className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center"
                      >
                        <Check className="h-3 w-3 mr-1" />
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-slate-500 text-sm">
                        No notifications yet.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {notifications.map((notification) => (
                          <div 
                            key={notification.id} 
                            className={cn(
                              "p-4 hover:bg-slate-50 transition-colors cursor-pointer",
                              !notification.read ? "bg-blue-50/30" : ""
                            )}
                            onClick={() => markNotificationAsRead(notification.id)}
                          >
                            <div className="flex gap-3">
                              <div className="shrink-0 mt-0.5">
                                {notification.type === 'alert' && <AlertCircle className="h-5 w-5 text-rose-500" />}
                                {notification.type === 'success' && <CheckCircle2 className="h-5 w-5 text-emerald-500" />}
                                {notification.type === 'info' && <Info className="h-5 w-5 text-blue-500" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className={cn(
                                  "text-sm font-medium",
                                  !notification.read ? "text-slate-900" : "text-slate-700"
                                )}>
                                  {notification.title}
                                </p>
                                <p className="text-sm text-slate-500 mt-0.5 line-clamp-2">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-slate-400 mt-1">
                                  {notification.time}
                                </p>
                              </div>
                              {!notification.read && (
                                <div className="shrink-0 flex items-center">
                                  <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="p-3 border-t border-slate-100 bg-slate-50/50 text-center">
                    <Link 
                      to="/notifications" 
                      onClick={() => setShowNotifications(false)}
                      className="text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                      View all notifications
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <div className="h-8 w-px bg-slate-200"></div>
            <img 
              src="https://picsum.photos/seed/user/32/32" 
              alt="User" 
              className="h-8 w-8 rounded-full border border-slate-200 ring-2 ring-white shadow-sm"
              referrerPolicy="no-referrer"
            />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-8 bg-slate-50/50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
