'use client';

import React, { useState } from 'react';
import Switch from './Switch';

export default function NotificationSettings() {
  const [settings, setSettings] = useState({
    filter: true,
    newsUpdates: false,
    reminders: false,
    pushNotifications: true,
    financialNotification: false,
    paymentUpdate: true,
    balanceNotification: false,
  });

  const handleToggle = (setting: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">Notification settings</h2>
      <p className="text-sm text-gray-600 mb-8">Select your notification preference</p>

      <div className="space-y-8">
        {/* Filter */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Filter</h3>
            <p className="text-sm text-gray-600">
              Select the notifications you prefer to receive and those you would like to disable.
            </p>
          </div>
          <Switch 
            checked={settings.filter} 
            onChange={() => handleToggle('filter')} 
          />
        </div>

        {/* News and updates */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">News and updates</h3>
            <p className="text-sm text-gray-600">
              News about product and feature updates.
            </p>
          </div>
          <Switch 
            checked={settings.newsUpdates} 
            onChange={() => handleToggle('newsUpdates')} 
          />
        </div>

        {/* Reminders */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Reminders</h3>
            <p className="text-sm text-gray-600">
              Get a notification to remind you of updates you might have missed.
            </p>
          </div>
          <Switch 
            checked={settings.reminders} 
            onChange={() => handleToggle('reminders')} 
          />
        </div>

        {/* Push notifications */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Push notifications</h3>
            <p className="text-sm text-gray-600">
              Get in-app notification about your savings and investments.
            </p>
          </div>
          <Switch 
            checked={settings.pushNotifications} 
            onChange={() => handleToggle('pushNotifications')} 
          />
        </div>

        {/* Financial notification */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Financial notification</h3>
            <p className="text-sm text-gray-600">
              financials notifications keep you informed about your account movement.
            </p>
          </div>
          <Switch 
            checked={settings.financialNotification} 
            onChange={() => handleToggle('financialNotification')} 
          />
        </div>

        {/* Payment update notification */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Payment update notification</h3>
            <p className="text-sm text-gray-600">
              Get notified when fund be deposited into your account.
            </p>
          </div>
          <Switch 
            checked={settings.paymentUpdate} 
            onChange={() => handleToggle('paymentUpdate')} 
          />
        </div>

        {/* Balance notification */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Balance notification</h3>
            <p className="text-sm text-gray-600">
              Get notified about your latest account balance
            </p>
          </div>
          <Switch 
            checked={settings.balanceNotification} 
            onChange={() => handleToggle('balanceNotification')} 
          />
        </div>
      </div>
    </div>
  );
} 