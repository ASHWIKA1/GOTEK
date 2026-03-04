import { useState } from 'react';
import { Search, Truck, MapPin, CheckCircle2, Clock, AlertCircle, Phone, Package, Facebook, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function PublicTracking() {
  const { orders } = useAppContext();
  const [trackingId, setTrackingId] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<any>(null);
  const [error, setError] = useState('');

  const handleTrack = () => {
    if (!trackingId.trim()) {
      setError('Please enter a tracking ID');
      return;
    }
    
    const order = orders.find(o => o.id.toLowerCase() === trackingId.trim().toLowerCase());
    if (order) {
      setSearchedOrder(order);
      setError('');
    } else {
      setSearchedOrder(null);
      setError('Order not found. Please check your tracking ID.');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-emerald-600';
      case 'In Transit': return 'bg-blue-600';
      case 'Delayed': return 'bg-rose-600';
      case 'Pending': return 'bg-amber-600';
      default: return 'bg-slate-600';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-emerald-50 border-emerald-100';
      case 'In Transit': return 'bg-blue-50 border-blue-100';
      case 'Delayed': return 'bg-rose-50 border-rose-100';
      case 'Pending': return 'bg-amber-50 border-amber-100';
      default: return 'bg-slate-50 border-slate-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'Delivered': return 'text-emerald-900';
      case 'In Transit': return 'text-blue-900';
      case 'Delayed': return 'text-rose-900';
      case 'Pending': return 'text-amber-900';
      default: return 'text-slate-900';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-4 px-8 flex items-center justify-between">
        <div className="flex items-center">
          <Truck className="h-6 w-6 text-blue-600 mr-2" />
          <span className="text-xl font-bold text-gray-900">LogiTrack</span>
        </div>
        <Link to="/dashboard" className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
          Admin Login
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full py-12 px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wider mb-4">
            <Truck className="h-3 w-3 mr-1.5" />
            REAL-TIME LOGISTICS TRACKING
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Track Your Shipment</h1>
          <p className="text-gray-500">Enter your tracking number below to see the current status and estimated delivery of your package.</p>
          
          <div className="mt-8 max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
              placeholder="Enter Tracking ID (e.g., ORD-8921-X)" 
              className="w-full pl-12 pr-32 py-4 bg-white border border-gray-200 rounded-xl text-base focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            />
            <button 
              onClick={handleTrack}
              className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Track
            </button>
          </div>
          {error && <p className="text-sm text-rose-500 mt-3">{error}</p>}
          <p className="text-xs text-gray-400 mt-3">Sample ID: <span onClick={() => { setTrackingId('ORD-8921-X'); handleTrack(); }} className="text-blue-500 cursor-pointer hover:underline">ORD-8921-X</span></p>
        </div>

        {searchedOrder && (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-6">
              {/* Status Card */}
              <div className={`rounded-2xl p-8 flex items-center justify-between border relative overflow-hidden ${getStatusBg(searchedOrder.status)}`}>
                <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4 ${getStatusColor(searchedOrder.status)}`}></div>
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-2.5 py-1 text-white text-xs font-bold rounded-md uppercase tracking-wider ${getStatusColor(searchedOrder.status)}`}>{searchedOrder.status}</span>
                    <span className={`text-sm opacity-80 ${getStatusText(searchedOrder.status)}`}>Updated recently</span>
                  </div>
                  <h2 className={`text-3xl font-bold mb-4 ${getStatusText(searchedOrder.status)}`}>
                    {searchedOrder.status === 'Delivered' ? 'Delivered Successfully' : 
                     searchedOrder.status === 'Delayed' ? 'Shipment Delayed' : 
                     'Arriving Soon'}
                  </h2>
                  <div className={`flex items-center space-x-6 text-sm font-medium opacity-90 ${getStatusText(searchedOrder.status)}`}>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {searchedOrder.date}
                    </div>
                    <div className="flex items-center">
                      <Package className="h-4 w-4 mr-2" />
                      Standard Ground
                    </div>
                  </div>
                </div>
                <div className={`relative z-10 w-24 h-24 rounded-full flex flex-col items-center justify-center text-white shadow-lg border-4 border-white ${getStatusColor(searchedOrder.status)}`}>
                  {searchedOrder.status === 'Delivered' ? <CheckCircle2 className="h-8 w-8 mb-1" /> : <Truck className="h-8 w-8 mb-1" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    {searchedOrder.status === 'Delivered' ? 'Delivered' : 'On the Way'}
                  </span>
                </div>
              </div>

              {/* Tracking History */}
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Tracking History</h3>
                    <p className="text-sm text-gray-500">Detailed updates for shipment {searchedOrder.id}</p>
                  </div>
                </div>

                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-gray-200 before:to-transparent">
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] flex items-center justify-between">
                      <div>
                        <h4 className="text-base font-bold text-blue-600">Current Status: {searchedOrder.status}</h4>
                        <p className="text-sm text-gray-500 flex items-center mt-1"><MapPin className="h-3 w-3 mr-1"/> {searchedOrder.destination}</p>
                      </div>
                      <time className="text-sm font-medium text-gray-500 text-right">{searchedOrder.date}</time>
                    </div>
                  </div>
                  
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <CheckCircle2 className="h-5 w-5 text-blue-500" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] flex items-center justify-between">
                      <div>
                        <h4 className="text-base font-bold text-gray-900">Order Placed</h4>
                        <p className="text-sm text-gray-500 flex items-center mt-1"><MapPin className="h-3 w-3 mr-1"/> System Entry</p>
                      </div>
                      <time className="text-sm font-medium text-gray-500 text-right">Initial</time>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Shipment Summary */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="text-sm font-bold text-gray-900 flex items-center mb-6">
                  <Package className="h-4 w-4 mr-2 text-blue-500" />
                  Shipment Summary
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">CUSTOMER</p>
                    <p className="text-sm font-medium text-gray-900">{searchedOrder.customer}</p>
                  </div>
                  <div className="w-full h-px bg-gray-100"></div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">DESTINATION</p>
                    <p className="text-sm font-medium text-gray-900">{searchedOrder.destination}</p>
                  </div>
                  <div className="w-full h-px bg-gray-100"></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">VALUE</p>
                      <p className="text-sm font-medium text-gray-900">{searchedOrder.value}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">SERVICE</p>
                      <p className="text-sm font-medium text-gray-900">Standard</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Need Help */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-start mb-4">
                  <div className="p-2 bg-gray-50 rounded-lg mr-3">
                    <AlertCircle className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Need Help?</h3>
                    <p className="text-xs text-gray-500 mt-1">If you have questions about your delivery or suspect a delay, our support team is available 24/7.</p>
                  </div>
                </div>
                <button className="w-full py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center mb-3">
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Courier
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 px-8 mt-12">
        <div className="max-w-6xl mx-auto grid grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <Truck className="h-6 w-6 text-blue-600 mr-2" />
              <span className="text-xl font-bold text-gray-900">LogiTrack</span>
            </div>
            <p className="text-sm text-gray-500 mb-6">Reliable logistics management and real-time tracking for modern businesses.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gray-600"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-gray-600"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-gray-600"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-blue-600">Express Delivery</a></li>
              <li><a href="#" className="hover:text-blue-600">Warehouse Management</a></li>
              <li><a href="#" className="hover:text-blue-600">Freight Forwarding</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-blue-600">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Careers</a></li>
              <li><a href="#" className="hover:text-blue-600">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Support</h4>
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <Mail className="h-4 w-4 mr-2" />
              support@logitrack.com
            </div>
            <button className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
              Track Another Order
            </button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto pt-8 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
          <div>
            &copy; 2026 LogiTrack. <a href="#" className="hover:text-gray-600">Privacy Policy</a> | <a href="#" className="hover:text-gray-600">Terms of Service</a>
          </div>
          <div>
            Secure Infrastructure powered by LogiCloud
          </div>
        </div>
      </footer>
    </div>
  );
}
