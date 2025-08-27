'use client';

import React, { useState } from 'react';
import SettingsMenu from '../components/settings/SettingsMenu';
import NotificationSettings from '../components/settings/NotificationSettings';

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('notification-preference');

  const renderSettingsContent = () => {
    switch (activeSection) {
      case 'notification-preference':
        return <NotificationSettings />;
      case 'access-permission':
        return <div className="p-6">Access and Permission settings coming soon...</div>;
      case 'languages':
        return <div className="p-6">Language settings coming soon...</div>;
      case 'data-privacy':
        return <div className="p-6">Data and Privacy settings coming soon...</div>;
      case 'backup-recovery':
        return <div className="p-6">Backup and Recovery options coming soon...</div>;
      case 'help-support':
        return <div className="p-6">Help and Support coming soon...</div>;
      default:
        return <NotificationSettings />;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Left Column - Settings Menu */}
      <div className="md:col-span-1">
        <SettingsMenu 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
      </div>
      
      {/* Right Column - Settings Content */}
      <div className="md:col-span-2">
        {renderSettingsContent()}
      </div>
    </div>
  );
} 