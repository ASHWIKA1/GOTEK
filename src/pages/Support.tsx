import { useState } from 'react';
import { HelpCircle, MessageSquare, Phone, Mail, FileText, ChevronRight, ChevronDown, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Support() {
  const { addNotification } = useAppContext();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;

    addNotification({
      title: 'Support Ticket Submitted',
      message: `Your ticket "${ticketSubject}" has been received. We will respond shortly.`,
      type: 'success'
    });

    setTicketSubject('');
    setTicketMessage('');
    setIsTicketModalOpen(false);
  };

  const faqs = [
    { q: "How do I track a multi-package shipment?", a: "You can track multi-package shipments by entering the master tracking number. The system will automatically display all associated packages and their individual statuses." },
    { q: "What happens if a delivery is marked as 'Failed'?", a: "A 'Failed' status usually means the carrier attempted delivery but was unsuccessful. They will typically try again the next business day. You can contact the carrier directly using the provided tracking number for specific details." },
    { q: "How can I update a customer's communication preferences?", a: "Navigate to the Customers page, select the specific customer, and you will find their Communication Preferences in the left sidebar. You can toggle email and SMS notifications there." },
    { q: "Where do I find the monthly performance reports?", a: "Monthly performance reports are available on the Reports page. You can use the date filter at the top to select specific months and export the data as a CSV or PDF." },
    { q: "Can I integrate LogiTrack with my existing ERP?", a: "Yes, LogiTrack offers a comprehensive REST API for integration with most major ERP systems. Please contact our technical support team for API documentation and integration assistance." }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">How can we help you?</h1>
        <div className="max-w-xl mx-auto relative">
          <input 
            type="text" 
            placeholder="Search for articles, guides, or FAQs..." 
            className="w-full pl-4 pr-12 py-4 bg-white border border-gray-200 rounded-xl text-base focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
          />
          <button className="absolute right-2 top-2 bottom-2 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700">
            Search
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div 
          onClick={() => setIsTicketModalOpen(true)}
          className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center hover:border-blue-200 transition-colors cursor-pointer"
        >
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Submit a Ticket</h3>
          <p className="text-sm text-gray-500 mb-4">Create a support ticket for complex issues.</p>
          <span className="text-sm font-medium text-blue-600">Open Ticket &rarr;</span>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center hover:border-blue-200 transition-colors cursor-pointer">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Phone Support</h3>
          <p className="text-sm text-gray-500 mb-4">Call us directly for urgent inquiries.</p>
          <span className="text-sm font-medium text-green-600">1-800-LOGITRACK</span>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center hover:border-blue-200 transition-colors cursor-pointer">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Email Us</h3>
          <p className="text-sm text-gray-500 mb-4">Send us an email and we'll reply within 24h.</p>
          <span className="text-sm font-medium text-purple-600">support@logitrack.com</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <FileText className="h-5 w-5 mr-2 text-gray-400" />
            Frequently Asked Questions
          </h2>
        </div>
        <div className="divide-y divide-gray-100">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-100 last:border-0">
              <button 
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-sm font-medium text-gray-900">{faq.q}</span>
                {expandedFaq === i ? (
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                )}
              </button>
              {expandedFaq === i && (
                <div className="px-6 pb-6 text-sm text-gray-600">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Submit Ticket Modal */}
      {isTicketModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">Submit Support Ticket</h2>
              <button 
                onClick={() => setIsTicketModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitTicket} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                <input 
                  type="text" 
                  required
                  value={ticketSubject}
                  onChange={e => setTicketSubject(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none"
                  placeholder="Brief description of the issue"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea 
                  required
                  value={ticketMessage}
                  onChange={e => setTicketMessage(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none resize-none"
                  rows={5}
                  placeholder="Provide details about your issue..."
                ></textarea>
              </div>
              <div className="pt-4 flex space-x-3">
                <button 
                  type="button"
                  onClick={() => setIsTicketModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
