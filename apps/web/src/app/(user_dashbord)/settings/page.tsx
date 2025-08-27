'use client';

import React, { useState } from 'react';
import SideNav from '../components/SideNav';
import SettingsMenu from '../components/settings/SettingsMenu';
import NotificationSettings from '../components/settings/NotificationSettings';

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('notification-preference');

  const renderSettingsContent = () => {
    switch (activeSection) {
      case 'notification-preference':
        return <NotificationSettings />;
      case 'access-permission':
        return (
          <div className="bg-white p-6 min-h-screen">
            <h2 className="text-2xl font-bold text-black mb-4">Access and Permission</h2>
            <p className="text-sm font-medium text-black">Access and Permission settings coming soon...</p>
          </div>
        );
      case 'languages':
        return (
          <div className="bg-white p-6 min-h-screen">
            <h2 className="text-2xl font-bold text-black mb-4">Languages Settings</h2>
            <p className="text-sm font-medium text-black">Language settings coming soon...</p>
          </div>
        );
      case 'data-privacy':
        return (
          <div className="bg-white p-6 min-h-screen">
            <h2 className="text-2xl font-bold text-black mb-4">Data and Privacy</h2>
            <p className="text-sm font-medium text-black">Data and Privacy settings coming soon...</p>
          </div>
        );
      case 'backup-recovery':
        return (
          <div className="bg-white p-6 min-h-screen">
            <h2 className="text-2xl font-bold text-black mb-4">Backup and Recovery</h2>
            <p className="text-sm font-medium text-black">Backup and Recovery options coming soon...</p>
          </div>
        );
      case 'help-support':
        return (
          <div className="bg-white p-6 min-h-screen">
            <h2 className="text-2xl font-bold text-black mb-4">Help and Support</h2>
            <p className="text-sm font-medium text-black">Help and Support coming soon...</p>
          </div>
        );
      default:
        return <NotificationSettings />;
    }
  };

  return (
    <div className="grid grid-cols-[1fr_1fr] bg-[#f2f3f4] min-h-screen">      
      {/* Middle Column - Settings Menu */}
      <div>
        <SettingsMenu 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
      </div>
      
      {/* Right Column - Settings Content */}
      <div>
        {renderSettingsContent()}
      </div>
    </div>
  );
}