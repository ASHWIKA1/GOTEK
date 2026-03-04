import { useState } from 'react';
import { Clock, CheckCircle2, Truck, AlertCircle, Calendar, Filter, Download, FileText, Share2, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useAppContext } from '../context/AppContext';

const monthlyData = [
  { name: 'Jan', orders: 3800, completed: 3600 },
  { name: 'Feb', orders: 3600, completed: 3500 },
  { name: 'Mar', orders: 4800, completed: 4600 },
  { name: 'Apr', orders: 4500, completed: 4300 },
  { name: 'May', orders: 5200, completed: 5000 },
  { name: 'Jun', orders: 5800, completed: 5600 },
];

const volumeData = [
  { time: '00:00', volume: 100, errors: 2 },
  { time: '04:00', volume: 150, errors: 3 },
  { time: '08:00', volume: 600, errors: 12 },
  { time: '12:00', volume: 842, errors: 18 },
  { time: '16:00', volume: 750, errors: 15 },
  { time: '20:00', volume: 300, errors: 5 },
  { time: '24:00', volume: 120, errors: 2 },
];

export default function Reports() {
  const { addNotification } = useAppContext();
  const [timeRange, setTimeRange] = useState('Last 30 Days');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const handleExportCSV = () => {
    // Simulate CSV generation
    addNotification({
      title: 'Export Complete',
      message: 'Your CSV report has been generated and downloaded.',
      type: 'success'
    });
  };

  const handleExportPDF = () => {
    // Simulate PDF generation
    addNotification({
      title: 'PDF Generated',
      message: 'Your PDF report is ready for viewing.',
      type: 'success'
    });
  };

  const handleTimeRangeChange = () => {
    const ranges = ['Last 7 Days', 'Last 30 Days', 'This Quarter', 'Year to Date'];
    const currentIndex = ranges.indexOf(timeRange);
    const nextIndex = (currentIndex + 1) % ranges.length;
    setTimeRange(ranges[nextIndex]);
    
    addNotification({
      title: 'Date Range Updated',
      message: `Report data updated to show ${ranges[nextIndex]}.`,
      type: 'info'
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Operational Intelligence</h1>
          <p className="text-sm text-gray-500 mt-1">Analyzing logistics performance and fulfillment efficiency across all stages.</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={handleTimeRangeChange}
            className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Calendar className="h-4 w-4 mr-2" />
            {timeRange}
          </button>
          <button 
            onClick={() => setIsFilterModalOpen(true)}
            className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </button>
          <button 
            onClick={handleExportCSV}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </button>
          <button 
            onClick={handleExportPDF}
            className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <FileText className="h-4 w-4 mr-2" />
            PDF Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-medium text-gray-500">Average Fulfillment Time</p>
            <div className="p-2 bg-blue-50 rounded-lg">
              <Clock className="h-4 w-4 text-blue-600" />
            </div>
          </div>
          <div className="flex items-end space-x-2">
            <h3 className="text-2xl font-bold text-gray-900">3.2 Days</h3>
            <span className="text-sm font-medium text-red-500 mb-1 flex items-center">
              &#8599; 12%
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">From order entry to delivery</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-medium text-gray-500">SLA Compliance</p>
            <div className="p-2 bg-blue-50 rounded-lg">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
            </div>
          </div>
          <div className="flex items-end space-x-2">
            <h3 className="text-2xl font-bold text-gray-900">94.8%</h3>
            <span className="text-sm font-medium text-green-600 mb-1 flex items-center">
              &#8599; 2.4%
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Percentage of on-time deliveries</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-medium text-gray-500">Carrier Reliability</p>
            <div className="p-2 bg-blue-50 rounded-lg">
              <Truck className="h-4 w-4 text-blue-600" />
            </div>
          </div>
          <div className="flex items-end space-x-2">
            <h3 className="text-2xl font-bold text-gray-900">91.2%</h3>
            <span className="text-sm font-medium text-red-500 mb-1 flex items-center">
              &#8600; 0.5%
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Based on pickup timeliness</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm font-medium text-gray-500">Return Rate</p>
            <div className="p-2 bg-blue-50 rounded-lg">
              <AlertCircle className="h-4 w-4 text-blue-600" />
            </div>
          </div>
          <div className="flex items-end space-x-2">
            <h3 className="text-2xl font-bold text-gray-900">2.1%</h3>
            <span className="text-sm font-medium text-red-500 mb-1 flex items-center">
              &#8599; 1.2%
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Damage or delivery failure</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Monthly Order Performance</h3>
              <p className="text-sm text-gray-500">Order throughput vs. completion rates</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Target: 6,000</span>
              <button className="text-gray-400 hover:text-gray-600">
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip cursor={{ fill: '#f9fafb' }} />
                <Bar dataKey="orders" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="completed" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center mt-4 space-x-6">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-sm mr-2"></div>
              <span className="text-sm text-gray-600">Total Orders</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-sm mr-2"></div>
              <span className="text-sm text-gray-600">Completed</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-1">Stage Bottleneck Analytics</h3>
          <p className="text-sm text-gray-500 mb-6">Average hours spent in each fulfillment stage</p>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-700">Order Processing</span>
                <span className="text-gray-500">2.4h</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '20%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-700">Warehouse Picking</span>
                <span className="text-gray-500">4.1h</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '35%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-700">Carrier Pickup</span>
                <span className="text-gray-500">1.8h</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-700">In Transit</span>
                <span className="text-gray-500">36.5h</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-900">Last Mile</span>
                <span className="text-gray-900 font-bold">18.2h</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-orange-50 rounded-lg border border-orange-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-orange-800">Critical Bottleneck:</span>
              <span className="text-sm font-bold text-orange-800">Last Mile Delivery</span>
            </div>
            <p className="text-xs text-orange-700">Last-mile duration has increased by 14% this month, primarily due to carrier delays in the Northeast region.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-1">Carrier Efficiency Ranking</h3>
          <p className="text-sm text-gray-500 mb-6">Comparison of success rates and handled volume</p>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <span className="w-6 text-center text-sm font-bold text-gray-400">1</span>
                <div className="ml-4">
                  <p className="text-sm font-bold text-gray-900">LogiExpress</p>
                  <p className="text-xs text-gray-500">2,400 orders handled</p>
                </div>
              </div>
              <span className="text-sm font-bold text-gray-900">98% Success</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-100 rounded-lg">
              <div className="flex items-center">
                <span className="w-6 text-center text-sm font-bold text-blue-400">2</span>
                <div className="ml-4">
                  <p className="text-sm font-bold text-gray-900">SwiftCargo</p>
                  <p className="text-xs text-gray-500">1,800 orders handled</p>
                </div>
              </div>
              <span className="text-sm font-bold text-blue-600">92% Success</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <span className="w-6 text-center text-sm font-bold text-gray-400">3</span>
                <div className="ml-4">
                  <p className="text-sm font-bold text-gray-900">PrimePortal</p>
                  <p className="text-xs text-gray-500">3,200 orders handled</p>
                </div>
              </div>
              <span className="text-sm font-bold text-gray-900">95% Success</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <span className="w-6 text-center text-sm font-bold text-gray-400">4</span>
                <div className="ml-4">
                  <p className="text-sm font-bold text-gray-900">GlobalPost</p>
                  <p className="text-xs text-gray-500">950 orders handled</p>
                </div>
              </div>
              <span className="text-sm font-bold text-gray-900">88% Success</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Volume vs. Error Rates</h3>
              <p className="text-sm text-gray-500">Correlation between load and service failures</p>
            </div>
            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">Live Data</span>
          </div>
          
          <div className="h-48 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="volume" stroke="#f97316" fillOpacity={1} fill="url(#colorVolume)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">PEAK THROUGHPUT</p>
              <h4 className="text-xl font-bold text-gray-900">842 <span className="text-sm font-normal text-gray-500">pkg/hr</span></h4>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">ERROR DENSITY</p>
              <h4 className="text-xl font-bold text-red-600">0.04%</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      {isFilterModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">Report Filters</h2>
              <button 
                onClick={() => setIsFilterModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Carrier</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>All Carriers</option>
                  <option>LogiExpress</option>
                  <option>SwiftCargo</option>
                  <option>PrimePortal</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Region</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>All Regions</option>
                  <option>North America</option>
                  <option>Europe</option>
                  <option>Asia Pacific</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Service Level</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>All Services</option>
                  <option>Standard</option>
                  <option>Express</option>
                  <option>Same Day</option>
                </select>
              </div>
              <div className="pt-4 flex space-x-3">
                <button 
                  onClick={() => setIsFilterModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
                >
                  Clear All
                </button>
                <button 
                  onClick={() => {
                    setIsFilterModalOpen(false);
                    addNotification({
                      title: 'Filters Applied',
                      message: 'Report data has been updated based on your filters.',
                      type: 'info'
                    });
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
