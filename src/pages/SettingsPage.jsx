import React, { useState } from 'react';
import { Bell, Lock, Globe, Shield, User, Mail, CreditCard, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    orderUpdates: true,
    promotions: true,
    twoFactor: false
  });

  const handleToggle = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
    toast.success('Setting updated!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      {/* Custom Fonts */}
      <style>{`
        /* Custom Toggle Switch */
        .toggle-checkbox:checked {
          right: 0;
          border-color: #f59e0b;
        }
        .toggle-checkbox:checked + .toggle-label {
          background-color: #f59e0b;
        }
      `}</style>

      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-10">
          <h1 className=" text-5xl font-bold text-gray-900 mb-2">
            Account <span className="text-amber-600">Settings</span>
          </h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full mb-4"></div>
          <p className="text-gray-600 text-lg">Manage your account preferences and security</p>
        </div>

        <div className="space-y-6">
          {/* Profile Settings */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border-2 border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-600 
                           flex items-center justify-center shadow-lg">
                <User className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className=" text-2xl font-bold text-gray-900">Profile Information</h2>
                <p className="text-gray-600">Update your personal details</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue="Pavithrachandrasekar"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                           font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Email Address</label>
                <input
                  type="email"
                  defaultValue="user@example.com"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                           font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Phone Number</label>
                <input
                  type="tel"
                  defaultValue="+91 9876543210"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                           font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Date of Birth</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                           font-medium"
                />
              </div>
            </div>

            <button className="mt-6 px-8 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 
                             hover:from-amber-600 hover:to-yellow-700 text-white rounded-xl 
                             font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              Save Changes
            </button>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border-2 border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-600 
                           flex items-center justify-center shadow-lg">
                <Bell className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className=" text-2xl font-bold text-gray-900">Notifications</h2>
                <p className="text-gray-600">Manage how you receive updates</p>
              </div>
            </div>

            <div className="space-y-6">
              {[
                { key: 'emailNotifications', title: 'Email Notifications', desc: 'Receive order updates via email' },
                { key: 'smsNotifications', title: 'SMS Notifications', desc: 'Receive SMS for important updates' },
                { key: 'orderUpdates', title: 'Order Updates', desc: 'Get notified about order status changes' },
                { key: 'promotions', title: 'Promotional Emails', desc: 'Receive offers and deals' }
              ].map((setting) => (
                <div key={setting.key} className="flex items-center justify-between py-4 px-6 
                                                 bg-gradient-to-r from-gray-50 to-white rounded-2xl
                                                 border-2 border-gray-100 hover:border-amber-200 transition-all">
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 mb-1">{setting.title}</p>
                    <p className="text-sm text-gray-600">{setting.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings[setting.key]}
                      onChange={() => handleToggle(setting.key)}
                      className="sr-only peer"
                    />
                    <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 
                                  peer-focus:ring-amber-300 rounded-full peer 
                                  peer-checked:after:translate-x-full peer-checked:after:border-white 
                                  after:content-[''] after:absolute after:top-0.5 after:left-[4px] 
                                  after:bg-white after:border-gray-300 after:border after:rounded-full 
                                  after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r 
                                  peer-checked:from-amber-500 peer-checked:to-yellow-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border-2 border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 
                           flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className=" text-2xl font-bold text-gray-900">Security</h2>
                <p className="text-gray-600">Keep your account secure</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Two-Factor */}
              <div className="flex items-center justify-between py-4 px-6 
                           bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl
                           border-2 border-green-200">
                <div className="flex-1">
                  <p className="font-bold text-gray-900 mb-1">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.twoFactor}
                    onChange={() => handleToggle('twoFactor')}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 
                                peer-focus:ring-amber-300 rounded-full peer 
                                peer-checked:after:translate-x-full peer-checked:after:border-white 
                                after:content-[''] after:absolute after:top-0.5 after:left-[4px] 
                                after:bg-white after:border-gray-300 after:border after:rounded-full 
                                after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-r 
                                peer-checked:from-amber-500 peer-checked:to-yellow-600"></div>
                </label>
              </div>

              {/* Change Password */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="w-full py-4 border-2 border-amber-500 text-amber-600 rounded-xl 
                                 hover:bg-amber-50 transition-all font-bold text-lg flex items-center 
                                 justify-center gap-3 transform hover:scale-105">
                  <Lock className="w-5 h-5" />
                  Change Password
                </button>
                <button className="w-full py-4 bg-gradient-to-r from-red-500 to-pink-600 
                                 hover:from-red-600 hover:to-pink-700 text-white rounded-xl 
                                 transition-all font-bold text-lg shadow-lg hover:shadow-xl
                                 transform hover:scale-105">
                  Delete Account
                </button>
              </div>
            </div>
          </div>

          {/* Language & Region */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border-2 border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 
                           flex items-center justify-center shadow-lg">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className=" text-2xl font-bold text-gray-900">Language & Region</h2>
                <p className="text-gray-600">Customize your experience</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Language</label>
                <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                                 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                                 font-medium bg-white">
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Tamil</option>
                  <option>Telugu</option>
                  <option>Kannada</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Currency</label>
                <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                                 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                                 font-medium bg-white">
                  <option>INR (₹)</option>
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                  <option>GBP (£)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Time Zone</label>
                <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                                 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                                 font-medium bg-white">
                  <option>IST (UTC+5:30)</option>
                  <option>PST (UTC-8:00)</option>
                  <option>EST (UTC-5:00)</option>
                  <option>GMT (UTC+0:00)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Date Format</label>
                <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                                 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                                 font-medium bg-white">
                  <option>DD/MM/YYYY</option>
                  <option>MM/DD/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border-2 border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-600 
                           flex items-center justify-center shadow-lg">
                <CreditCard className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className=" text-2xl font-bold text-gray-900">Payment Methods</h2>
                <p className="text-gray-600">Manage your saved payment options</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl border-2 border-amber-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-xl 
                                  flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">•••• •••• •••• 4242</p>
                      <p className="text-sm text-gray-600">Expires 12/25</p>
                    </div>
                  </div>
                  <button className="px-6 py-2 border-2 border-red-500 text-red-600 rounded-xl 
                                   hover:bg-red-50 transition-all font-semibold">
                    Remove
                  </button>
                </div>
              </div>

              <button className="w-full py-4 border-2 border-dashed border-amber-500 text-amber-600 
                               rounded-2xl hover:bg-amber-50 transition-all font-bold text-lg
                               flex items-center justify-center gap-3">
                <Sparkles className="w-5 h-5" />
                Add New Payment Method
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;