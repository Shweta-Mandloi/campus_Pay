import { Plus, Search, MoreVertical, QrCode, Edit, Trash2 } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { DataTable } from '../common/DataTable';
import { useState } from 'react';

export function VendorManagement() {
  const [showAddModal, setShowAddModal] = useState(false);

  const vendors = [
    {
      id: 'V001',
      name: 'Campus Cafe',
      owner: 'Robert Brown',
      email: 'cafe@campus.edu',
      phone: '+1 234 567 8900',
      status: 'Active',
      totalSales: '$12,450',
    },
    {
      id: 'V002',
      name: 'Library Store',
      owner: 'Emma Wilson',
      email: 'library@campus.edu',
      phone: '+1 234 567 8901',
      status: 'Active',
      totalSales: '$8,320',
    },
    {
      id: 'V003',
      name: 'Sports Shop',
      owner: 'James Davis',
      email: 'sports@campus.edu',
      phone: '+1 234 567 8902',
      status: 'Inactive',
      totalSales: '$5,670',
    },
  ];

  const columns = [
    { key: 'id', label: 'Vendor ID' },
    { key: 'name', label: 'Shop Name' },
    { key: 'owner', label: 'Owner' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            value === 'Active'
              ? 'bg-success/10 text-success'
              : 'bg-muted text-muted-foreground'
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'totalSales',
      label: 'Total Sales',
      render: (value: string) => (
        <span className="font-semibold text-foreground">{value}</span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <QrCode className="w-4 h-4 text-primary" />
          </button>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Edit className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-2 hover:bg-destructive/10 rounded-lg transition-colors">
            <Trash2 className="w-4 h-4 text-destructive" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeItem="vendors" userRole="admin" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Vendor Management" userName="Admin User" />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Header Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search vendors..."
                className="w-full pl-11 pr-4 py-3 border border-input-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover transition-colors font-medium flex items-center gap-2 justify-center"
            >
              <Plus className="w-5 h-5" />
              Add Vendor
            </button>
          </div>

          {/* Vendors Table */}
          <DataTable columns={columns} data={vendors} />

          {/* Add Vendor Modal */}
          {showAddModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <div className="bg-card border border-border rounded-lg p-6 w-full max-w-md">
                <h3 className="text-xl font-semibold text-foreground mb-4">Add New Vendor</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Shop Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter shop name"
                      className="w-full px-4 py-3 border border-input-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Owner Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter owner name"
                      className="w-full px-4 py-3 border border-input-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="vendor@campus.edu"
                      className="w-full px-4 py-3 border border-input-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 234 567 8900"
                      className="w-full px-4 py-3 border border-input-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="flex-1 px-4 py-3 border border-input-border rounded-lg hover:bg-secondary transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover transition-colors font-medium"
                    >
                      Add Vendor
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
