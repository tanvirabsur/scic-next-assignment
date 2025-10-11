import { useState } from 'react';
import {
  Menu,
  X,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
  Gift,
  Truck,
  Wallet,
  HelpCircle
} from 'lucide-react';

export default function DashboardSidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '#',
      badge: null
    },
    {
      id: 'products',
      label: 'Products',
      icon: Package,
      href: '#',
      badge: '12',
      submenu: [
        { label: 'All Products', href: '#' },
        { label: 'Add Product', href: '#' },
        { label: 'Categories', href: '#' },
        { label: 'Inventory', href: '#' }
      ]
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: ShoppingCart,
      href: '#',
      badge: '8',
      submenu: [
        { label: 'All Orders', href: '#' },
        { label: 'Pending', href: '#' },
        { label: 'Processing', href: '#' },
        { label: 'Completed', href: '#' }
      ]
    },
    {
      id: 'customers',
      label: 'Customers',
      icon: Users,
      href: '#',
      submenu: [
        { label: 'All Customers', href: '#' },
        { label: 'New Customers', href: '#' },
        { label: 'Customer Reviews', href: '#' }
      ]
    },
    {
      id: 'sales',
      label: 'Sales & Analytics',
      icon: BarChart3,
      href: '#',
      submenu: [
        { label: 'Sales Report', href: '#' },
        { label: 'Revenue', href: '#' },
        { label: 'Traffic', href: '#' },
        { label: 'Conversion Rate', href: '#' }
      ]
    },
    {
      id: 'promotions',
      label: 'Promotions',
      icon: Gift,
      href: '#',
      badge: '3'
    },
    {
      id: 'shipping',
      label: 'Shipping',
      icon: Truck,
      href: '#',
      submenu: [
        { label: 'Shipments', href: '#' },
        { label: 'Tracking', href: '#' },
        { label: 'Carriers', href: '#' }
      ]
    },
    {
      id: 'finance',
      label: 'Finance',
      icon: Wallet,
      href: '#',
      submenu: [
        { label: 'Transactions', href: '#' },
        { label: 'Payouts', href: '#' },
        { label: 'Invoices', href: '#' }
      ]
    }
  ];

  const bottomMenuItems = [
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      href: '#',
      submenu: [
        { label: 'Account Settings', href: '#' },
        { label: 'Store Settings', href: '#' },
        { label: 'Payment Methods', href: '#' },
        { label: 'Integrations', href: '#' }
      ]
    },
    {
      id: 'support',
      label: 'Support',
      icon: HelpCircle,
      href: '#',
      submenu: [
        { label: 'Help Center', href: '#' },
        { label: 'Contact Us', href: '#' },
        { label: 'Documentation', href: '#' }
      ]
    }
  ];

  const MenuItem = ({ item }) => {
    const isOpen = openDropdown === item.id;
    const IconComponent = item.icon;

    return (
      <div key={item.id}>
        <button
          onClick={() => item.submenu && toggleDropdown(item.id)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all hover:bg-gray-100 text-gray-700 hover:text-gray-900"
        >
          <div className="flex items-center gap-3">
            <IconComponent size={20} className="flex-shrink-0" />
            <span className="font-medium">{item.label}</span>
          </div>
          <div className="flex items-center gap-2">
            {item.badge && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
            {item.submenu && (
              <ChevronDown
                size={16}
                className={`transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
              />
            )}
          </div>
        </button>

        {/* Submenu */}
        {item.submenu && isOpen && (
          <div className="ml-3 border-l-2 border-gray-200">
            {item.submenu.map((subitem) => (
              <a
                key={subitem.label}
                href={subitem.href}
                className="block px-4 py-2 text-sm rounded-lg transition-all ml-2 my-1 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                {subitem.label}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg bg-white text-gray-900 shadow-lg"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 w-64 bg-white border-r border-gray-200 transition-all duration-300 fixed md:relative left-0 top-0 h-screen flex flex-col shadow-lg z-40 md:shadow-none overflow-y-auto`}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
              🛍️
            </div>
            <span className="font-bold text-lg text-gray-900">Store Admin</span>
          </div>
        </div>

        {/* Main Menu */}
        <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-1">
          {menuItems.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </nav>

        {/* Bottom Menu */}
        <div className="border-t border-gray-200 px-3 py-4 space-y-1">
          {bottomMenuItems.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </div>

        {/* Logout Button */}
        <div className="border-t border-gray-200 px-3 py-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-red-50 text-red-600 hover:text-red-700 font-medium">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>

        {/* User Profile Section */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-gray-900">John Doe</p>
              <p className="text-xs text-gray-600">Admin Account</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      
    </div>
  );
}