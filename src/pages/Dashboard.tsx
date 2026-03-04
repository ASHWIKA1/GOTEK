import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Filter, Settings2, AlertCircle, Clock, CheckCircle2, Package, ArrowUpRight, ArrowDownRight, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function Dashboard() {
  const { orders } = useAppContext();

  const pendingCount = orders.filter(o => o.status === 'Pending').length;
  const transitCount = orders.filter(o => o.status === 'In Transit').length;
  const deliveredCount = orders.filter(o => o.status === 'Delivered').length;
  const delayedCount = orders.filter(o => o.status === 'Delayed').length;
  const cancelledCount = orders.filter(o => o.status === 'Cancelled').length;

  const data = [
    { name: 'Pending', value: pendingCount, fill: '#3b82f6' },
    { name: 'Transit', value: transitCount, fill: '#22c55e' },
    { name: 'Delayed', value: delayedCount, fill: '#f97316' },
    { name: 'Delivered', value: deliveredCount, fill: '#16a34a' },
    { name: 'Cancelled', value: cancelledCount, fill: '#ef4444' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Operational pulse of logistics and delivery performance.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            <Filter className="h-4 w-4 mr-2 text-slate-400" />
            Filter Views
          </button>
          <Link to="/orders" className="flex items-center px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 shadow-sm transition-colors">
            <Settings2 className="h-4 w-4 mr-2" />
            Manage All Orders
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-slate-100 rounded-lg">
              <Package className="h-5 w-5 text-slate-700" />
            </div>
            <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              12% inc
            </span>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500">Open Orders</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1 font-mono tracking-tight">{pendingCount + transitCount}</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            </div>
            <span className="flex items-center text-sm font-medium text-rose-600 bg-rose-50 px-2 py-1 rounded-md">
              <ArrowDownRight className="h-3 w-3 mr-1" />
              5% dec
            </span>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500">Completed Today</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1 font-mono tracking-tight">{deliveredCount}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-rose-100 rounded-lg">
              <Clock className="h-5 w-5 text-rose-700" />
            </div>
            <span className="flex items-center text-sm font-medium text-rose-600 bg-rose-50 px-2 py-1 rounded-md">
              <ArrowDownRight className="h-3 w-3 mr-1" />
              3% inc
            </span>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500">Delayed Orders</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1 font-mono tracking-tight">{delayedCount}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-slate-100 rounded-lg">
              <AlertCircle className="h-5 w-5 text-slate-600" />
            </div>
            <span className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              0.4% inc
            </span>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-500">SLA Compliance</p>
            <h3 className="text-3xl font-bold text-slate-900 mt-1 font-mono tracking-tight">98.2%</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Chart */}
        <div className="col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Order Pipeline Visualization</h3>
              <p className="text-sm text-slate-500">Current volume distribution across delivery stages</p>
            </div>
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <Settings2 className="h-5 w-5" />
            </button>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40} fill="#0f172a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Critical Alerts */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-rose-50/50 rounded-t-xl flex items-center">
            <AlertCircle className="h-5 w-5 text-rose-600 mr-2" />
            <h3 className="font-semibold text-rose-900">Critical Alerts</h3>
          </div>
          <div className="p-4 flex-1 space-y-4 overflow-y-auto">
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-900 font-mono text-sm">#ORD-8921-X</span>
                <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-xs font-medium rounded-md">Delayed</span>
              </div>
              <p className="text-sm text-slate-600">High-value electronics shipment stuck at North Hub Customs for 48h+.</p>
              <Link to="/orders/ORD-8921-X" className="text-sm text-slate-900 font-medium hover:underline">Take Action &rarr;</Link>
            </div>
            <div className="w-full h-px bg-slate-100"></div>
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-900 font-mono text-sm">#ORD-9024-M</span>
                <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded-md">Rerouted</span>
              </div>
              <p className="text-sm text-slate-600">Weather delay in Chicago area. Shipment redirected to alternative route.</p>
              <Link to="/customers" className="text-sm text-slate-900 font-medium hover:underline">Update Customer &rarr;</Link>
            </div>
            <div className="w-full h-px bg-slate-100"></div>
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-900 font-mono text-sm">#ORD-7712-B</span>
                <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-xs font-medium rounded-md">Critical</span>
              </div>
              <p className="text-sm text-slate-600">Damaged packaging reported during last mile handoff by Driver #921.</p>
              <Link to="/orders/ORD-7712-B" className="text-sm text-slate-900 font-medium hover:underline">Contact Logistics &rarr;</Link>
            </div>
          </div>
          <div className="p-4 border-t border-slate-100">
            <Link to="/notifications" className="block text-center w-full py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              View All Notifications
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center">
              <Clock className="h-5 w-5 text-slate-400 mr-2" />
              Recent Operational Activity
            </h3>
            <button className="text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors">See History</button>
          </div>
          <div className="space-y-6">
            {[
              { title: 'Bulk Dispatch Processed (42 items)', user: 'Sarah Jenkins', time: '14 mins ago', tag: 'System', img: '1' },
              { title: 'Route Optimized for Fleet #2', user: 'AI Optimizer', time: '32 mins ago', tag: 'Automated', img: '2' },
              { title: 'Customer Complaint Resolved (#ORD-882)', user: 'Michael Chen', time: '1 hour ago', tag: 'Support', img: '3' },
              { title: 'New Vendor Onboarded: SkyLink Air', user: 'Elena Rodriguez', time: '2 hours ago', tag: 'Admin', img: '4' },
              { title: 'Warehouse Audit Completed - Sector B', user: 'System Bot', time: '4 hours ago', tag: 'Maintenance', img: '5' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center">
                  <img src={`https://picsum.photos/seed/${item.img}/32/32`} alt="" className="h-8 w-8 rounded-full mr-3 border border-slate-200" referrerPolicy="no-referrer" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500">by {item.user} • {item.time}</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">{item.tag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Fleet Performance */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-1">Fleet Performance</h3>
          <p className="text-sm text-slate-500 mb-6">Live health status of delivery assets</p>
          
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-slate-700">Active Vehicles</span>
                <span className="text-slate-500 font-mono text-xs">124 / 130</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-slate-900 h-2 rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-slate-700">Fuel Efficiency Index</span>
                <span className="text-slate-500 font-mono text-xs">8.4 L/100km</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-slate-700">Driver Safety Score</span>
                <span className="text-slate-500 font-mono text-xs">94 / 100</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-slate-900 h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 border border-slate-100 rounded-lg text-center bg-slate-50">
              <Truck className="h-6 w-6 text-slate-400 mx-auto mb-2" />
              <h4 className="text-xl font-bold text-slate-900 font-mono">12</h4>
              <p className="text-xs text-slate-500 uppercase tracking-wider mt-1 font-medium">In Service</p>
            </div>
            <div className="p-4 border border-slate-100 rounded-lg text-center bg-slate-50">
              <Package className="h-6 w-6 text-slate-400 mx-auto mb-2" />
              <h4 className="text-xl font-bold text-slate-900 font-mono">84</h4>
              <p className="text-xs text-slate-500 uppercase tracking-wider mt-1 font-medium">On Route</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
