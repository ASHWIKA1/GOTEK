import { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, TrendingUp, Package, Clock, Search, Filter, MoreVertical, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function CustomerProfile() {
  const { orders, settings, updateSettings } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter orders for this specific customer (simulated by just taking a slice or matching name if we had a real DB)
  // For now, we'll just use the global orders but pretend they belong to Alexander
  const customerOrders = orders.slice(0, 5);

  const filteredHistory = customerOrders.filter(order => 
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePreferenceChange = (key: string, value: boolean) => {
    updateSettings({ [key]: value });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center text-sm text-slate-500 mb-1 font-medium tracking-wider">
            <span>CRM MANAGEMENT</span>
            <span className="mx-2">/</span>
            <span className="text-slate-900">ALEXANDER PIERCE</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Customer Profile</h1>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            Export Data
          </button>
          <button className="flex items-center px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 shadow-sm transition-colors">
            + Create New Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
            <img src="https://picsum.photos/seed/alexander/96/96" alt="" className="h-24 w-24 rounded-full mx-auto mb-4 border-4 border-white shadow-sm" referrerPolicy="no-referrer" />
            <h2 className="text-xl font-bold text-slate-900">Alexander Pierce</h2>
            <div className="flex items-center justify-center mt-2 space-x-2">
              <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-md border border-slate-200">Platinum Member</span>
              <span className="text-xs text-slate-500 font-mono font-medium">ID: CUST-8821</span>
            </div>

            <div className="mt-6 space-y-3 text-left">
              <div className="flex items-center text-sm text-slate-600">
                <Mail className="h-4 w-4 mr-3 text-slate-400" />
                a.pierce@corporate-global.com
              </div>
              <div className="flex items-center text-sm text-slate-600">
                <Phone className="h-4 w-4 mr-3 text-slate-400" />
                +1 (555) 012-3456
              </div>
              <div className="flex items-start text-sm text-slate-600">
                <MapPin className="h-4 w-4 mr-3 text-slate-400 mt-0.5" />
                <span>123 Logistics Way, Suite 500, Chicago, IL 60601</span>
              </div>
              <div className="flex items-center text-sm text-slate-600">
                <Calendar className="h-4 w-4 mr-3 text-slate-400" />
                Customer since Jan 2021
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button className="flex items-center justify-center px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm">
                <Mail className="h-4 w-4 mr-2" />
                Email
              </button>
              <button className="flex items-center justify-center px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                <MessageSquare className="h-4 w-4 mr-2" />
                SMS
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-1 flex items-center">
              <CheckCircle2 className="h-4 w-4 mr-2 text-emerald-500" />
              Communication Preferences
            </h3>
            <p className="text-xs text-slate-500 mb-4">Manage how we reach this customer</p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-900">Email Notifications</p>
                  <p className="text-xs text-slate-500">Shipment alerts and monthly reports</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.emailNotifications}
                  onChange={(e) => handlePreferenceChange('emailNotifications', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 accent-slate-900" 
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-900">SMS Updates</p>
                  <p className="text-xs text-slate-500">Real-time delivery status texts</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.smsAlerts}
                  onChange={(e) => handlePreferenceChange('smsAlerts', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 accent-slate-900" 
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-900">Marketing Material</p>
                  <p className="text-xs text-slate-500">Promo offers and service updates</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.marketingEmails}
                  onChange={(e) => handlePreferenceChange('marketingEmails', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 accent-slate-900" 
                />
              </div>
            </div>
            
            <button 
              onClick={() => updateSettings(settings)}
              className="w-full mt-6 text-sm text-slate-900 font-medium hover:underline"
            >
              Save Preferences
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
              <Clock className="h-4 w-4 mr-2 text-slate-400" />
              Internal Manager Notes
            </h3>
            <p className="text-sm text-slate-600 italic bg-slate-50 p-4 rounded-lg border border-slate-100">
              "Preferred delivery window is usually after 4 PM. High-value customer, prioritize last-mile delivery quality."
            </p>
          </div>
        </div>

        {/* Right Main */}
        <div className="col-span-2 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">LIFETIME SPEND</p>
              <div className="flex items-end justify-between">
                <h3 className="text-3xl font-bold text-slate-900 font-mono tracking-tight">$48,210.50</h3>
                <div className="p-2 bg-emerald-50 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                </div>
              </div>
              <p className="text-xs font-medium text-emerald-600 mt-2 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12% YoY
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">TOTAL SHIPMENTS</p>
              <div className="flex items-end justify-between">
                <h3 className="text-3xl font-bold text-slate-900 font-mono tracking-tight">142</h3>
                <div className="p-2 bg-slate-100 rounded-lg">
                  <Package className="h-5 w-5 text-slate-700" />
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">AVG. LEAD TIME</p>
              <div className="flex items-end justify-between">
                <h3 className="text-3xl font-bold text-slate-900 font-mono tracking-tight">2.4 Days</h3>
                <div className="p-2 bg-slate-100 rounded-lg">
                  <Clock className="h-5 w-5 text-slate-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Order History */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Order History</h2>
                <p className="text-sm text-slate-500">All logistics records for Alexander Pierce</p>
              </div>
              <div className="flex space-x-3">
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Search orders..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 bg-slate-50 border border-transparent rounded-lg text-sm focus:bg-white focus:border-slate-300 focus:ring-4 focus:ring-slate-100 outline-none w-64 transition-all"
                  />
                </div>
                <button className="flex items-center px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="px-6 py-4 text-sm font-semibold text-slate-900">Order ID</th>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-900">Date</th>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-900">Destination</th>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-900">Amount</th>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-900">Status</th>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredHistory.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium font-mono text-slate-900">
                        <Link to={`/orders/${order.id}`} className="hover:underline">{order.id}</Link>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 font-mono">{order.date}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{order.destination}</td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-900 font-mono">{order.value}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${
                          order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                          order.status === 'In Transit' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          order.status === 'Pending' ? 'bg-slate-50 text-slate-700 border-slate-200' :
                          'bg-rose-50 text-rose-700 border-rose-200'
                        }`}>
                          {order.status === 'Delivered' && <CheckCircle2 className="h-3 w-3 mr-1" />}
                          {order.status === 'In Transit' && <Package className="h-3 w-3 mr-1" />}
                          {(order.status === 'Cancelled' || order.status === 'Delayed') && <AlertCircle className="h-3 w-3 mr-1" />}
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-slate-600 transition-colors">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-slate-100 flex items-center justify-between">
              <p className="text-sm text-slate-500">Showing {filteredHistory.length} of {customerOrders.length} orders</p>
              <div className="flex space-x-2">
                <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">Previous</button>
                <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">Next</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Popular Routes</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-slate-600">
                    <MapPin className="h-4 w-4 mr-2 text-slate-400" />
                    Chicago &rarr; Los Angeles
                  </div>
                  <span className="text-sm font-medium text-slate-900 font-mono">28 shipments</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-slate-600">
                    <MapPin className="h-4 w-4 mr-2 text-slate-400" />
                    Chicago &rarr; New York
                  </div>
                  <span className="text-sm font-medium text-slate-900 font-mono">19 shipments</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-slate-600">
                    <MapPin className="h-4 w-4 mr-2 text-slate-400" />
                    Chicago &rarr; Miami
                  </div>
                  <span className="text-sm font-medium text-slate-900 font-mono">12 shipments</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Service Reliability</h3>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center text-sm text-slate-600">
                  <CheckCircle2 className="h-4 w-4 mr-2 text-slate-400" />
                  On-Time Rate
                </div>
                <span className="text-sm font-bold text-slate-900 font-mono">98.2%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
                <div className="bg-slate-900 h-2 rounded-full" style={{ width: '98.2%' }}></div>
              </div>
              <p className="text-xs text-slate-500">Alexander is currently exceeding the average SLA threshold of 94.5% across all active logistics pipelines.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
