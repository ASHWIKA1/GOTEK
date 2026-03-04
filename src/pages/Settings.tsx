import { useState } from 'react';
import { Settings2, User, Bell, Shield, Key, Globe, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Settings() {
  const { settings, updateSettings } = useAppContext();
  const [activeTab, setActiveTab] = useState('General');
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = () => {
    // In a real app, we'd save the local state to context here, 
    // but for simplicity we're updating context directly on change
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  const handleToggle = (key: string) => {
    updateSettings({ [key]: !settings[key] });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account settings and preferences.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100">
          {['General', 'Notifications', 'Security', 'Team'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-medium ${
                activeTab === tab 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-8">
          {activeTab === 'General' && (
            <>
              {/* Profile Section */}
              <section>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <User className="h-5 w-5 mr-2 text-gray-400" />
                  Profile Information
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input type="text" defaultValue="Admin" className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input type="text" defaultValue="User" className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input type="email" defaultValue="admin@logitrack.com" className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
              </section>

              <hr className="border-gray-100" />

              {/* Preferences Section */}
              <section>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Settings2 className="h-5 w-5 mr-2 text-gray-400" />
                  System Preferences
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Timezone</p>
                      <p className="text-xs text-gray-500">Set your local timezone for accurate reporting.</p>
                    </div>
                    <select className="p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white w-48">
                      <option>Pacific Time (PT)</option>
                      <option>Eastern Time (ET)</option>
                      <option>UTC</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Language</p>
                      <p className="text-xs text-gray-500">Select your preferred interface language.</p>
                    </div>
                    <select className="p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white w-48">
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>
                </div>
              </section>
            </>
          )}

          {activeTab === 'Notifications' && (
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Bell className="h-5 w-5 mr-2 text-gray-400" />
                Notification Preferences
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Critical Alerts</p>
                    <p className="text-xs text-gray-500">Get notified immediately about delayed shipments.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settings.emailNotifications}
                    onChange={() => handleToggle('emailNotifications')}
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Daily Summary</p>
                    <p className="text-xs text-gray-500">Receive a daily email with order statistics.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settings.marketingEmails}
                    onChange={() => handleToggle('marketingEmails')}
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                  />
                </div>
              </div>
            </section>
          )}

          {activeTab === 'Security' && (
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Shield className="h-5 w-5 mr-2 text-gray-400" />
                Security Settings
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Two-Factor Authentication</p>
                    <p className="text-xs text-gray-500">Add an extra layer of security to your account.</p>
                  </div>
                  <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Enable 2FA
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Change Password</p>
                    <p className="text-xs text-gray-500">Update your account password.</p>
                  </div>
                  <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Update
                  </button>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'Team' && (
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Globe className="h-5 w-5 mr-2 text-gray-400" />
                Team Management
              </h3>
              <p className="text-sm text-gray-500 mb-4">Manage who has access to this workspace.</p>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                Invite Team Member
              </button>
            </section>
          )}

          <div className="flex items-center justify-end pt-4 space-x-4">
            {showSaved && (
              <span className="flex items-center text-sm font-medium text-green-600">
                <CheckCircle2 className="h-4 w-4 mr-1" />
                Settings saved
              </span>
            )}
            <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
