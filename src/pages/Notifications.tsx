import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Clock, Filter, RefreshCw, Search, MessageSquare, Mail, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const logs = [
  { type: 'SMS', recipient: '+1 (555) 012-3456', order: 'LT-8829', subject: '"Out for Delivery"', time: '2023-10-24 14:30', status: 'delivered' },
  { type: 'Email', recipient: 'sarah.connor@example.com', order: 'LT-8830', subject: '"Order Confirmation"', time: '2023-10-24 13:15', status: 'delivered' },
  { type: 'SMS', recipient: '+1 (555) 987-6543', order: 'LT-8831', subject: '"Delivery Delayed"', time: '2023-10-24 11:05', status: 'failed' },
  { type: 'Email', recipient: 'm.scott@dundermifflin.com', order: 'LT-8832', subject: '"Package Picked Up"', time: '2023-10-24 09:45', status: 'sent' },
  { type: 'SMS', recipient: '+1 (555) 234-5678', order: 'LT-8833', subject: '"Address Verification"', time: '2023-10-24 08:20', status: 'delivered' },
];

export default function Notifications() {
  const { addNotification } = useAppContext();
  const [target, setTarget] = useState('');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState<'sms' | 'email'>('sms');
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSend = () => {
    if (!target || !message) return;
    
    setIsSending(true);
    // Simulate API call
    setTimeout(() => {
      setIsSending(false);
      setShowSuccess(true);
      
      addNotification({
        title: `Manual ${channel.toUpperCase()} Sent`,
        message: `Message sent to ${target}: ${message.substring(0, 30)}...`,
        type: 'success'
      });

      setTarget('');
      setMessage('');
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notification Center</h1>
          <p className="text-sm text-gray-500 mt-1">Monitor delivery alerts and manage customer communications.</p>
        </div>
        <div className="flex items-center text-sm font-medium text-gray-700">
          System Live: Gateway Healthy
          <div className="ml-2 h-2 w-2 rounded-full bg-green-500"></div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Sent (24h)</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">2,482</h3>
            <p className="text-xs text-gray-500 mt-1">+12% from yesterday</p>
          </div>
          <div className="p-3 bg-blue-50 rounded-full">
            <Send className="h-6 w-6 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Delivery Success</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">98.4%</h3>
            <p className="text-xs text-gray-500 mt-1">Above average (97%)</p>
          </div>
          <div className="p-3 bg-green-50 rounded-full">
            <CheckCircle2 className="h-6 w-6 text-green-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Failure Alerts</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">42</h3>
            <p className="text-xs text-gray-500 mt-1">-3% improvement</p>
          </div>
          <div className="p-3 bg-red-50 rounded-full">
            <AlertCircle className="h-6 w-6 text-red-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Queued Status</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">18</h3>
          </div>
          <div className="p-3 bg-blue-50 rounded-full">
            <Clock className="h-6 w-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Communication Logs</h2>
                <p className="text-sm text-gray-500">Comprehensive history of all automated and manual alerts sent.</p>
              </div>
              <div className="flex space-x-3">
                <button className="flex items-center px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </button>
                <button className="flex items-center px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="px-6 py-4 text-sm font-semibold text-gray-900">Type</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-900">Recipient</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-900">Order ID</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-900">Subject</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-900">Timestamp</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {logs.map((log, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center text-sm font-medium text-gray-900">
                          {log.type === 'SMS' ? <MessageSquare className="h-4 w-4 mr-2 text-blue-500" /> : <Mail className="h-4 w-4 mr-2 text-gray-500" />}
                          {log.type}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{log.recipient}</td>
                      <td className="px-6 py-4 text-sm font-medium text-blue-600">
                        <Link to={`/orders/${log.order}`} className="hover:underline">{log.order}</Link>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 italic">{log.subject}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{log.time}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                          log.status === 'delivered' ? 'bg-gray-100 text-gray-700 border-gray-200' :
                          log.status === 'failed' ? 'bg-red-600 text-white border-red-700' :
                          'bg-gray-50 text-gray-600 border-gray-200'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-gray-100 flex items-center justify-between">
              <p className="text-sm text-gray-500">Showing 5 of 1,248 notifications</p>
              <div className="flex space-x-2">
                <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">Previous</button>
                <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">Next</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between cursor-pointer hover:border-blue-200 transition-colors">
              <div className="flex items-center">
                <div className="p-2 bg-orange-50 rounded-lg mr-3">
                  <Mail className="h-5 w-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Delivery Window Confirmed</h4>
                  <p className="text-xs text-gray-500">Sent to 42 recipients in 'New York'</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>
            
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between cursor-pointer hover:border-blue-200 transition-colors">
              <div className="flex items-center">
                <div className="p-2 bg-blue-50 rounded-lg mr-3">
                  <MessageSquare className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Driver Arriving SMS</h4>
                  <p className="text-xs text-gray-500">Triggered for Order #LT-2209</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Gateway Activity Log</h3>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-white bg-gray-300 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-500 w-12">14:45</span>
                    <p className="text-sm text-gray-900 ml-4">Primary SMS Gateway switched to backup (Twilio to Vonage)</p>
                  </div>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">system</span>
                </div>
              </div>
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-white bg-gray-300 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-500 w-12">12:10</span>
                    <p className="text-sm text-gray-900 ml-4">Bulk email campaign "LogiTrack Rewards" completed (5,000 sent)</p>
                  </div>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">campaign</span>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-4 h-4 rounded-full border-2 border-white bg-gray-300 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-500 w-12">09:00</span>
                    <p className="text-sm text-gray-900 ml-4">Daily automated report: 99.1% delivery for Morning Batch</p>
                  </div>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">system</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center mb-4">
              <Send className="h-5 w-5 text-blue-500 mr-2" />
              <h3 className="text-lg font-bold text-gray-900">Manual Trigger</h3>
            </div>
            <p className="text-sm text-gray-500 mb-6">Send high-priority manual updates to customers regarding their shipments.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Order or Customer</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input 
                    type="text" 
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    placeholder="Enter Order ID (e.g., LT...)" 
                    className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Communication Channel</label>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setChannel('sms')}
                    className={`flex-1 flex items-center justify-center py-2 rounded-lg text-sm font-medium transition-colors ${
                      channel === 'sms' ? 'bg-blue-50 border border-blue-200 text-blue-700' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    SMS
                  </button>
                  <button 
                    onClick={() => setChannel('email')}
                    className={`flex-1 flex items-center justify-center py-2 rounded-lg text-sm font-medium transition-colors ${
                      channel === 'email' ? 'bg-blue-50 border border-blue-200 text-blue-700' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Email
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message Template</label>
                <select className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                  <option>Select a template...</option>
                  <option>Delivery Delay Notice</option>
                  <option>Address Verification Request</option>
                  <option>Out for Delivery Alert</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Custom Message Body</label>
                <textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  rows={4}
                  placeholder="Type your message here..."
                ></textarea>
                <p className="text-xs text-gray-500 mt-1 text-right">{message.length} / 160 characters (1 SMS unit)</p>
              </div>

              {showSuccess && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-center text-green-700 text-sm font-medium">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Notification sent successfully!
                </div>
              )}

              <button 
                onClick={handleSend}
                disabled={!target || !message || isSending}
                className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? (
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Send className="h-4 w-4 mr-2" />
                )}
                {isSending ? 'Sending...' : 'Send Notification Now'}
              </button>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg flex items-start">
              <Clock className="h-4 w-4 text-gray-400 mr-2 mt-0.5 shrink-0" />
              <p className="text-xs text-gray-500">Manual triggers are logged and reviewed for quality assurance. High-priority alerts bypass customer DND settings.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
