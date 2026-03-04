import { useState } from 'react';
import { Package, Printer, MoreVertical, CheckCircle2, Clock, MapPin, CreditCard, Mail, MessageSquare, Phone, Truck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useAppContext, OrderStatus } from '../context/AppContext';

export default function ShipmentDetails() {
  const { id } = useParams();
  const { orders, updateOrderStatus } = useAppContext();
  const order = orders.find(o => o.id === id) || orders[0]; // Fallback to first order if not found

  const [newNote, setNewNote] = useState('');
  const [notes, setNotes] = useState([
    { id: 1, author: 'Sarah Jenkins', time: 'Oct 12, 11:45 AM', text: 'Customer requested a signature for delivery.', type: 'user' },
    { id: 2, author: 'System', time: 'Oct 12, 10:32 AM', text: 'Address verified and confirmed by USPS database.', type: 'system' }
  ]);
  const [isStatusMenuOpen, setIsStatusMenuOpen] = useState(false);

  const handlePostNote = () => {
    if (!newNote.trim()) return;
    
    const note = {
      id: Date.now(),
      author: 'Admin User',
      time: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }),
      text: newNote,
      type: 'user'
    };
    
    setNotes([note, ...notes]);
    setNewNote('');
  };

  const handleStatusUpdate = (status: OrderStatus) => {
    if (order) {
      updateOrderStatus(order.id, status);
      setIsStatusMenuOpen(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center text-sm text-slate-500 mb-1 font-medium tracking-wider">
            <Link to="/orders" className="hover:text-slate-900 transition-colors">Orders</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900 font-mono">#{order.id}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Shipment Details</h1>
        </div>
        <div className="flex space-x-3">
          <button onClick={() => window.print()} className="flex items-center px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            <Printer className="h-4 w-4 mr-2 text-slate-400" />
            Print Label
          </button>
          <div className="flex rounded-lg shadow-sm relative">
            <button 
              onClick={() => setIsStatusMenuOpen(!isStatusMenuOpen)}
              className="px-4 py-2 bg-slate-900 text-white rounded-l-lg text-sm font-medium hover:bg-slate-800 transition-colors"
            >
              Update Status
            </button>
            <button 
              onClick={() => setIsStatusMenuOpen(!isStatusMenuOpen)}
              className="px-2 py-2 bg-slate-800 text-white rounded-r-lg border-l border-slate-700 hover:bg-slate-700 transition-colors"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
            
            {isStatusMenuOpen && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-50">
                <div className="py-1">
                  {['Pending', 'In Transit', 'Delivered', 'Delayed', 'Cancelled'].map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusUpdate(status as OrderStatus)}
                      className={`w-full text-left px-4 py-2 text-sm ${order.status === status ? 'bg-slate-50 text-slate-900 font-medium' : 'text-slate-700 hover:bg-slate-50'}`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          {/* Tracking Timeline */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <div className="p-3 bg-slate-100 rounded-lg mr-4 border border-slate-200">
                  <Package className="h-6 w-6 text-slate-700" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Standard Express Shipping</h3>
                  <div className="flex items-center mt-0.5">
                    <p className="text-sm text-slate-500 font-mono mr-3">TRK922810055</p>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-md border ${
                      order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      order.status === 'In Transit' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      order.status === 'Pending' ? 'bg-slate-50 text-slate-700 border-slate-200' :
                      'bg-rose-50 text-rose-700 border-rose-200'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-md uppercase tracking-wider border border-slate-200">
                  ESTIMATED ARRIVAL: OCT 15, 2023
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute top-5 left-6 right-6 h-1 bg-slate-100 rounded-full"></div>
              <div className="absolute top-5 left-6 w-1/2 h-1 bg-slate-900 rounded-full"></div>
              
              <div className="relative flex justify-between">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white border-4 border-white shadow-sm z-10 ${['Pending', 'In Transit', 'Delivered', 'Delayed'].includes(order.status) ? 'bg-slate-900' : 'bg-slate-300'}`}>
                    <Package className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mt-3">Ordered</p>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">Oct 12, 10:30 AM</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white border-4 border-white shadow-sm z-10 ${['In Transit', 'Delivered', 'Delayed'].includes(order.status) ? 'bg-slate-900' : 'bg-slate-300'}`}>
                    <Clock className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mt-3">Processed</p>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">Oct 12, 02:15 PM</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white border-4 border-white shadow-sm z-10 ${['In Transit', 'Delivered', 'Delayed'].includes(order.status) ? 'bg-slate-900' : 'bg-slate-300'}`}>
                    <Truck className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mt-3">Shipped</p>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">Oct 13, 09:00 AM</p>
                </div>
                <div className={`flex flex-col items-center ${order.status === 'Delivered' ? '' : 'opacity-50'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm z-10 ${order.status === 'Delivered' ? 'bg-slate-900 text-white' : 'bg-white border-2 border-slate-200 text-slate-400'}`}>
                    <MapPin className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mt-3">Out for Delivery</p>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">Oct 14, 08:30 AM</p>
                </div>
                <div className={`flex flex-col items-center ${order.status === 'Delivered' ? '' : 'opacity-50'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm z-10 ${order.status === 'Delivered' ? 'bg-emerald-600 text-white' : 'bg-white border-2 border-slate-200 text-slate-400'}`}>
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mt-3">Delivered</p>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">{order.status === 'Delivered' ? 'Oct 14, 02:45 PM' : 'Pending'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Order Items</h3>
            <p className="text-sm text-slate-500 mb-4">3 items in this shipment</p>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">SKU</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Qty</th>
                    <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 flex items-center">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg mr-3 border border-slate-200"></div>
                      <span className="text-sm font-medium text-slate-900">Ergonomic Office Chair</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-mono">CHR-9920-BLK</td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-mono">$299.00</td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-mono">1</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 font-mono text-right">$299.00</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 flex items-center">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg mr-3 border border-slate-200"></div>
                      <span className="text-sm font-medium text-slate-900">Wireless Mechanical Keyboard</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-mono">KBD-4412-RGB</td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-mono">$129.50</td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-mono">2</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 font-mono text-right">$259.00</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 flex items-center">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg mr-3 border border-slate-200"></div>
                      <span className="text-sm font-medium text-slate-900">USB-C Thunderbolt Dock</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-mono">DCK-1010-SLV</td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-mono">$180.00</td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-mono">1</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 font-mono text-right">$180.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center mb-4">
                <MapPin className="h-5 w-5 text-slate-400 mr-2" />
                <h3 className="text-sm font-bold text-slate-900">Shipping Address</h3>
              </div>
              <p className="text-sm font-medium text-slate-900">Jonathan Wickers</p>
              <p className="text-sm text-slate-600 mt-1">1548 Continental Drive<br/>Suite 204, Downtown Metro<br/>San Francisco, CA 94103</p>
              <p className="text-sm text-slate-500 italic mt-3">"Leave at front desk if not available"</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center mb-4">
                <CreditCard className="h-5 w-5 text-slate-400 mr-2" />
                <h3 className="text-sm font-bold text-slate-900">Payment Method</h3>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-8 bg-slate-900 rounded flex items-center justify-center text-white text-xs font-bold mr-3 shadow-sm">VISA</div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Visa Ending in &bull;&bull;&bull;&bull; 4421</p>
                  <p className="text-xs text-slate-500 mt-0.5">Authorized on Oct 12, 10:31 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Log */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Shipment Activity Log</h3>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-white bg-slate-900 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-slate-900">Arrived at San Francisco Sorting Facility</h4>
                    <time className="text-xs font-medium text-slate-500 font-mono">Oct 13, 11:30 PM</time>
                  </div>
                  <p className="text-sm text-slate-500 flex items-center"><MapPin className="h-3 w-3 mr-1"/> San Francisco, CA</p>
                </div>
              </div>
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-white bg-slate-300 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-slate-900">Departed from Distribution Center</h4>
                    <time className="text-xs font-medium text-slate-500 font-mono">Oct 13, 09:00 AM</time>
                  </div>
                  <p className="text-sm text-slate-500 flex items-center"><MapPin className="h-3 w-3 mr-1"/> Los Angeles, CA</p>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-white bg-slate-300 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-slate-900">Order Picked Up by Courier</h4>
                    <time className="text-xs font-medium text-slate-500 font-mono">Oct 12, 04:45 PM</time>
                  </div>
                  <p className="text-sm text-slate-500 flex items-center"><MapPin className="h-3 w-3 mr-1"/> Warehouse A</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Customer Card */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center mb-6">
              <img src={`https://picsum.photos/seed/${order.avatar}/48/48`} alt="" className="h-12 w-12 rounded-full mr-4 border border-slate-200" referrerPolicy="no-referrer" />
              <div>
                <h3 className="text-lg font-bold text-slate-900">{order.customer}</h3>
                <p className="text-sm text-slate-500">Gold Tier Member &bull; Join 2021</p>
              </div>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-slate-600">
                <Mail className="h-4 w-4 mr-3 text-slate-400" />
                j.wickers@example.com
              </div>
              <div className="flex items-center text-sm text-slate-600">
                <Phone className="h-4 w-4 mr-3 text-slate-400" />
                +1 (555) 012-3456
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div>
                <p className="text-xs text-slate-500 mb-1">Total Orders:</p>
                <p className="text-sm font-bold text-slate-900 font-mono">24</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Lifetime Value:</p>
                <p className="text-sm font-bold text-slate-900 font-mono">$4,120.50</p>
              </div>
            </div>
            <Link to="/customers" className="block text-center w-full mt-6 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              View Full Profile
            </Link>
          </div>

          {/* Communication */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center">
                <MessageSquare className="h-4 w-4 mr-2 text-slate-400" />
                Communication
              </h3>
              <button className="text-xs font-medium text-slate-900 hover:underline">+ New</button>
            </div>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="p-1.5 bg-slate-100 rounded text-slate-700 mr-3 mt-0.5">
                  <MessageSquare className="h-3 w-3" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-900">SMS</p>
                    <span className="text-xs text-slate-500">Today</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">Out for delivery notification sent.</p>
                  <span className="text-[10px] font-medium text-emerald-600 mt-1 block">Delivered</span>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-1.5 bg-slate-100 rounded text-slate-600 mr-3 mt-0.5">
                  <Mail className="h-3 w-3" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-900">EMAIL</p>
                    <span className="text-xs text-slate-500">Yesterday</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">Shipping confirmation with tracking ID.</p>
                  <span className="text-[10px] font-medium text-slate-900 mt-1 block">Opened</span>
                </div>
              </div>
            </div>
          </div>

          {/* Internal Notes */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
              <Printer className="h-4 w-4 mr-2 text-slate-400" />
              Internal Notes
            </h3>
            <div className="space-y-4 mb-4 max-h-64 overflow-y-auto pr-2">
              {notes.map(note => (
                <div key={note.id}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-slate-900">{note.author}</span>
                    <span className="text-xs text-slate-500">{note.time}</span>
                  </div>
                  <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">{note.text}</p>
                </div>
              ))}
            </div>
            <textarea 
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-transparent rounded-lg text-sm focus:bg-white focus:border-slate-300 focus:ring-4 focus:ring-slate-100 outline-none resize-none transition-all"
              rows={3}
              placeholder="Add a private note for the team..."
            ></textarea>
            <button 
              onClick={handlePostNote}
              disabled={!newNote.trim()}
              className="w-full mt-2 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              Post Note
            </button>
          </div>

          {/* Operations Help */}
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">OPERATIONS HELP</h3>
            <div className="space-y-2">
              <button className="block text-sm text-slate-900 hover:underline font-medium">Resend Confirmation Email</button>
              <button className="block text-sm text-slate-900 hover:underline font-medium">Modify Shipping Address</button>
              <button className="block text-sm text-rose-600 hover:underline font-medium">Request Return Authorization</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
