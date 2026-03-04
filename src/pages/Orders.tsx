import { useState } from 'react';
import { Package, CheckCircle2, Clock, AlertCircle, Search, Filter, MoreVertical, Download, Calendar, Plus, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext, OrderStatus } from '../context/AppContext';

const statusStyles = {
  'In Transit': 'bg-blue-50 text-blue-700 border-blue-200',
  'Delivered': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Pending': 'bg-slate-50 text-slate-700 border-slate-200',
  'Delayed': 'bg-rose-50 text-rose-700 border-rose-200',
  'Cancelled': 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function Orders() {
  const { orders, addOrder, deleteOrders, addNotification } = useAppContext();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [timeRange, setTimeRange] = useState('Last 30 Days');
  const [newOrder, setNewOrder] = useState({
    customer: '',
    destination: '',
    status: 'Pending' as OrderStatus,
    value: '',
  });

  const filteredOrders = orders.filter(order => {
    const matchesTab = activeTab === 'All' || order.status === activeTab;
    const matchesSearch = 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.destination.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedOrders(filteredOrders.map(o => o.id));
    } else {
      setSelectedOrders([]);
    }
  };

  const handleSelectOrder = (id: string) => {
    setSelectedOrders(prev => 
      prev.includes(id) ? prev.filter(oId => oId !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = () => {
    if (selectedOrders.length > 0) {
      deleteOrders(selectedOrders);
      setSelectedOrders([]);
      addNotification({
        title: 'Orders Deleted',
        message: `Successfully deleted ${selectedOrders.length} order(s).`,
        type: 'success'
      });
    }
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    addOrder({
      ...newOrder,
      avatar: Math.floor(Math.random() * 10).toString(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    });
    setIsCreateModalOpen(false);
    setNewOrder({ customer: '', destination: '', status: 'Pending', value: '' });
    addNotification({
      title: 'Order Created',
      message: `New order for ${newOrder.customer} has been created successfully.`,
      type: 'success'
    });
  };

  const handleExportCSV = () => {
    addNotification({
      title: 'Export Complete',
      message: 'Your CSV export of orders has been generated and downloaded.',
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
      message: `Orders view updated to show ${ranges[nextIndex]}.`,
      type: 'info'
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center text-sm text-slate-500 mb-1 font-medium tracking-wider">
            <span>LOGISTICS</span>
            <span className="mx-2">/</span>
            <span className="text-slate-900">ORDERS</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Orders Management</h1>
          <p className="text-sm text-slate-500 mt-1">Monitor, manage, and process all incoming and outgoing shipments.</p>
        </div>
        <div className="flex space-x-3">
          {selectedOrders.length > 0 && (
            <button 
              onClick={handleDeleteSelected}
              className="flex items-center px-4 py-2 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-sm font-medium hover:bg-rose-100 transition-colors"
            >
              Delete Selected ({selectedOrders.length})
            </button>
          )}
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 shadow-sm transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create New Order
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-slate-100 rounded-lg">
            <Package className="h-6 w-6 text-slate-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Active Shipments</p>
            <h3 className="text-2xl font-bold text-slate-900 font-mono tracking-tight">1,284</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-100 rounded-lg">
            <CheckCircle2 className="h-6 w-6 text-emerald-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">On Time Rate</p>
            <h3 className="text-2xl font-bold text-slate-900 font-mono tracking-tight">94.2%</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-slate-100 rounded-lg">
            <Clock className="h-6 w-6 text-slate-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Pending Pickup</p>
            <h3 className="text-2xl font-bold text-slate-900 font-mono tracking-tight">42</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-rose-100 rounded-lg">
            <AlertCircle className="h-6 w-6 text-rose-700" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Delayed Orders</p>
            <h3 className="text-2xl font-bold text-slate-900 font-mono tracking-tight">12</h3>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">All Shipments</h2>
              <p className="text-sm text-slate-500">Showing {filteredOrders.length} total orders</p>
            </div>
            <div className="flex space-x-2">
              <button 
                onClick={() => setIsFilterModalOpen(true)}
                className="p-2 text-slate-400 hover:text-slate-600 border border-slate-200 rounded-lg transition-colors"
              >
                <Filter className="h-4 w-4" />
              </button>
              <button className="p-2 text-slate-400 hover:text-slate-600 border border-slate-200 rounded-lg transition-colors">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between space-x-4">
            <div className="flex space-x-1 bg-slate-50/50 p-1 rounded-lg border border-slate-100">
              {['All', 'Pending', 'In Transit', 'Delivered', 'Cancelled'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
                    tab === activeTab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={handleTimeRangeChange}
                className="flex items-center px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Calendar className="h-4 w-4 mr-2 text-slate-400" />
                {timeRange}
              </button>
              <button 
                onClick={handleExportCSV}
                className="flex items-center px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Download className="h-4 w-4 mr-2 text-slate-400" />
                Export
              </button>
            </div>
          </div>

          <div className="mt-4 relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
            <input 
              type="text" 
              placeholder="Search by order ID, customer name, or destination..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-transparent rounded-lg text-sm focus:bg-white focus:border-slate-300 focus:ring-4 focus:ring-slate-100 outline-none transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">
                  <input 
                    type="checkbox" 
                    checked={selectedOrders.length === filteredOrders.length && filteredOrders.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-slate-300 text-slate-900 focus:ring-slate-900 accent-slate-900" 
                  />
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Order ID â†‘â†“</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Customer</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Destination</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className={`hover:bg-slate-50 transition-colors ${selectedOrders.includes(order.id) ? 'bg-slate-50/80' : ''}`}>
                  <td className="px-6 py-4">
                    <input 
                      type="checkbox" 
                      checked={selectedOrders.includes(order.id)}
                      onChange={() => handleSelectOrder(order.id)}
                      className="rounded border-slate-300 text-slate-900 focus:ring-slate-900 accent-slate-900" 
                    />
                  </td>
                  <td className="px-6 py-4">
                    <Link to={`/orders/${order.id}`} className="text-sm font-mono font-medium text-slate-900 hover:underline">
                      {order.id}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <Link to="/customers" className="flex items-center hover:opacity-80 transition-opacity">
                      <img src={`https://picsum.photos/seed/${order.avatar}/32/32`} alt="" className="h-8 w-8 rounded-full mr-3 border border-slate-200" referrerPolicy="no-referrer" />
                      <span className="text-sm font-medium text-slate-900">{order.customer}</span>
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{order.destination}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${statusStyles[order.status as keyof typeof statusStyles]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-mono font-medium text-slate-900 text-right">{order.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-slate-100 flex items-center justify-between">
          <p className="text-sm text-slate-500">Showing {filteredOrders.length} of {orders.length} results</p>
          <div className="flex space-x-1">
            <button className="px-3 py-1 border border-slate-200 rounded-md text-sm text-slate-500 hover:bg-slate-50 transition-colors">&lt;</button>
            <button className="px-3 py-1 border border-slate-900 bg-slate-900 text-white rounded-md text-sm font-medium shadow-sm">1</button>
            <button className="px-3 py-1 border border-slate-200 rounded-md text-sm text-slate-700 hover:bg-slate-50 transition-colors">2</button>
            <button className="px-3 py-1 border border-slate-200 rounded-md text-sm text-slate-700 hover:bg-slate-50 transition-colors">3</button>
            <span className="px-3 py-1 text-slate-500">...</span>
            <button className="px-3 py-1 border border-slate-200 rounded-md text-sm text-slate-700 hover:bg-slate-50 transition-colors">12</button>
            <button className="px-3 py-1 border border-slate-200 rounded-md text-sm text-slate-500 hover:bg-slate-50 transition-colors">&gt;</button>
          </div>
        </div>
      </div>

      {/* Create Order Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">Create New Order</h2>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateOrder} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Customer Name</label>
                <input 
                  type="text" 
                  required
                  value={newOrder.customer}
                  onChange={e => setNewOrder({...newOrder, customer: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none"
                  placeholder="e.g. Jane Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Destination</label>
                <input 
                  type="text" 
                  required
                  value={newOrder.destination}
                  onChange={e => setNewOrder({...newOrder, destination: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none"
                  placeholder="e.g. New York, USA"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Order Value</label>
                <input 
                  type="text" 
                  required
                  value={newOrder.value}
                  onChange={e => setNewOrder({...newOrder, value: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none"
                  placeholder="e.g. $1,200.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Initial Status</label>
                <select 
                  value={newOrder.status}
                  onChange={e => setNewOrder({...newOrder, status: e.target.value as OrderStatus})}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Transit">In Transit</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Delayed">Delayed</option>
                </select>
              </div>
              <div className="pt-4 flex space-x-3">
                <button 
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Create Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Filter Modal */}
      {isFilterModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">Filter Orders</h2>
              <button 
                onClick={() => setIsFilterModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Destination Region</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>All Regions</option>
                  <option>North America</option>
                  <option>Europe</option>
                  <option>Asia Pacific</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Order Value</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>Any Value</option>
                  <option>Under $500</option>
                  <option>$500 - $2,000</option>
                  <option>Over $2,000</option>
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
                      message: 'Order list has been updated based on your filters.',
                      type: 'info'
                    });
                  }}
                  className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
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
