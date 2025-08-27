import React from 'react';
import { Search, ChevronRight } from 'lucide-react';

interface SettingsMenuProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const settingsItems = [
  { id: 'access-permission', label: 'Access and permission' },
  { id: 'languages', label: 'Languages Settings' },
  { id: 'notification-preference', label: 'Notification preference' },
  { id: 'data-privacy', label: 'Data and privacy' },
  { id: 'backup-recovery', label: 'Backup and recovery options' },
  { id: 'help-support', label: 'Help and support' },
  { id: 'log-out', label: 'Log out' },
];

export default function SettingsMenu({ activeSection, onSectionChange }: SettingsMenuProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Settings</h2>
      
      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="search"
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Settings Menu Items */}
      <nav className="space-y-1">
        {settingsItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`w-full flex items-center justify-between px-3 py-3 text-left text-sm font-medium rounded-lg transition-colors ${
              activeSection === item.id
                ? 'bg-gray-200 text-gray-900'
                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            {item.label}
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>
        ))}
      </nav>
    </div>
  );
} 