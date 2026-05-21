import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogOut, BarChart3, Users, FileText, CheckSquare, ShoppingCart, Settings, TrendingUp, File, Plus } from 'lucide-react';
import { formatRoleLabel } from '../../utils/formatters';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const role = localStorage.getItem('role');
  const username = localStorage.getItem('username');

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    window.location.href = '/';
  };

  // Menu items based on role
  const getMenuItems = () => {
    const baseItems = [
      { path: '/dashboard', icon: BarChart3, label: 'Dashboard', roles: ['procurement_officer', 'approver', 'auditor'] },
      { path: '/request-form', icon: Plus, label: 'Create Request', roles: ['procurement_officer', 'approver'] },
      { path: '/vendors', icon: Users, label: 'Vendors', roles: ['procurement_officer', 'approver'] },
      { path: '/quotes', icon: FileText, label: 'Quotes', roles: ['procurement_officer', 'approver'] },
      { path: '/documents', icon: File, label: 'Documents', roles: ['procurement_officer', 'approver'] },
      { path: '/reports', icon: TrendingUp, label: 'Reports', roles: ['procurement_officer', 'approver', 'auditor'] },
    ];

    if (role === 'auditor') {
      return [
        { path: '/dashboard', icon: BarChart3, label: 'Dashboard', roles: ['auditor'] },
        { path: '/audit', icon: CheckSquare, label: 'Audit Logs', roles: ['auditor'] },
        { path: '/reports', icon: TrendingUp, label: 'Reports', roles: ['auditor'] },
      ];
    }

    if (role === 'approver') {
      return [
        { path: '/dashboard', icon: BarChart3, label: 'Dashboard', roles: ['approver'] },
        { path: '/approvals', icon: CheckSquare, label: 'Approvals', roles: ['approver'] },
        { path: '/quotes', icon: FileText, label: 'Quotes', roles: ['approver'] },
        { path: '/documents', icon: File, label: 'Documents', roles: ['approver'] },
        { path: '/reports', icon: TrendingUp, label: 'Reports', roles: ['approver'] },
      ];
    }

    // Default for procurement_officer and others
    return baseItems;
  };

  const menuItems = getMenuItems();

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-blue-600 text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static top-0 left-0 h-screen w-64 bg-gradient-to-b from-slate-900 to-slate-800
        transform lg:transform-none transition-transform duration-300 z-40
        flex flex-col border-r border-slate-700 shadow-lg
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo / Brand */}
        <div className="px-6 py-6 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">SecureProcure</h2>
          <p className="text-xs text-gray-400 mt-1">Enterprise Platform</p>
        </div>

        {/* User Info */}
        <div className="px-6 py-4 border-b border-slate-700">
          <div className="text-sm font-medium text-gray-200">{username}</div>
          <div className="text-xs text-gray-400 mt-1">{formatRoleLabel(role)}</div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-4">
          {menuItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`
                flex items-center gap-3 px-3 py-2 rounded-lg mb-1 text-sm font-medium
                transition-all duration-200 whitespace-nowrap
                ${isActive(item.path)
                  ? 'bg-blue-600/20 text-blue-300 border-l-2 border-blue-500 pl-2'
                  : 'text-gray-300 hover:bg-slate-700/50 hover:text-gray-100'
                }
              `}
            >
              <item.icon size={18} className="flex-shrink-0" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="px-4 py-4 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:bg-red-600/20 hover:text-red-300 transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
