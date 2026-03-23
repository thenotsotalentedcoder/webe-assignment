import { useState } from 'react'
import { Link } from 'react-router-dom'

const orders = [
  { id: 'ORD-001', item: 'Wireless Headphones', date: '2026-01-15', status: 'Delivered', total: 79 },
  { id: 'ORD-002', item: 'Mechanical Keyboard', date: '2026-02-03', status: 'Shipped', total: 120 },
  { id: 'ORD-003', item: 'USB Hub', date: '2026-02-20', status: 'Processing', total: 28 },
  { id: 'ORD-004', item: 'Desk Lamp', date: '2026-03-01', status: 'Delivered', total: 35 },
]

const statusCls = {
  Delivered: 'bg-green-100 text-green-800',
  Shipped: 'bg-blue-100 text-blue-800',
  Processing: 'bg-yellow-100 text-yellow-800',
}

function ProfilePanel() {
  return (
    <div>
      <div className="w-16 h-16 rounded-full bg-linear-to-br from-blue-600 to-blue-400 text-white text-2xl font-black flex items-center justify-center mb-3">
        OK
      </div>
      <h2 className="text-xl font-extrabold text-slate-900 mb-1">Osama Khizar</h2>
      <p className="text-slate-400 text-sm mb-6">osama.khizar@example.com</p>
      <div className="border border-slate-200 rounded-xl overflow-hidden">
        {[
          ['Member Since', 'September 2025'],
          ['Location', 'Edinburgh, UK'],
          ['Phone', '999-999-9999'],
          ['Plan', 'Pro'],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between px-5 py-3 border-b border-slate-100 last:border-0 text-sm">
            <span className="text-slate-400">{label}</span>
            <span className="font-semibold text-slate-800">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SettingsPanel() {
  const [settings, setSettings] = useState({ name: 'Osama Khizar', email: 'osama.khizar@example.com', notifications: true })

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target
    setSettings({ ...settings, [name]: type === 'checkbox' ? checked : value })
  }

  return (
    <div className="max-w-md">
      <h2 className="text-xl font-extrabold text-slate-900 mb-6">Settings</h2>
      {[
        { label: 'Display Name', name: 'name', type: 'text' },
        { label: 'Email', name: 'email', type: 'email' },
      ].map(f => (
        <div key={f.name} className="mb-4">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">{f.label}</label>
          <input
            name={f.name}
            type={f.type}
            value={settings[f.name]}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-400"
          />
        </div>
      ))}
      <div className="flex items-center gap-3 mb-6">
        <input
          type="checkbox"
          name="notifications"
          id="notif"
          checked={settings.notifications}
          onChange={handleChange}
          className="w-4 h-4 accent-blue-600"
        />
        <label htmlFor="notif" className="text-sm text-slate-700">Enable email notifications</label>
      </div>
      <button className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition text-sm">
        Save Changes
      </button>
    </div>
  )
}

function OrdersPanel() {
  return (
    <div>
      <h2 className="text-xl font-extrabold text-slate-900 mb-6">Order History</h2>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {['Order ID', 'Item', 'Date', 'Status', 'Total'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition">
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{o.id}</td>
                <td className="px-4 py-3 font-semibold text-slate-800">{o.item}</td>
                <td className="px-4 py-3 text-slate-500">{o.date}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusCls[o.status]}`}>{o.status}</span>
                </td>
                <td className="px-4 py-3 font-bold text-slate-800">${o.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Dashboard() {
  const [activeTab, setActiveTab] = useState('profile')

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-800 font-medium mb-6 inline-block">← Home</Link>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-6">Dashboard</h1>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="flex border-b border-slate-200 bg-slate-50">
            {['profile', 'settings', 'orders'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-7 py-4 text-sm font-semibold capitalize transition border-b-2 -mb-px ${
                  activeTab === tab
                    ? 'text-blue-600 border-blue-600'
                    : 'text-slate-400 border-transparent hover:text-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="p-8">
            {activeTab === 'profile' && <ProfilePanel />}
            {activeTab === 'settings' && <SettingsPanel />}
            {activeTab === 'orders' && <OrdersPanel />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
