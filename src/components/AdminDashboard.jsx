import React, { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';
import { LayoutDashboard, CheckCircle, Clock, Loader2, PieChart as PieChartIcon } from 'lucide-react';
import StatusBadge from './StatusBadge';

const complaintTypes = ['All', 'Electricity', 'Water', 'Road', 'Garbage', 'Streetlight'];
const statusOptions = ['All', 'Pending', 'In Progress', 'Resolved'];

const STATUS_COLORS = {
  Pending: '#ef4444', 
  'In Progress': '#fbbf24',
  Resolved: '#34d399'
};

const CHART_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'];

// Progress Bar component
const ProgressBar = ({ status }) => {
  const getProgressProps = () => {
    switch (status) {
      case 'Pending':
        return { width: '33%', color: STATUS_COLORS['Pending'] }; // red
      case 'In Progress':
        return { width: '66%', color: STATUS_COLORS['In Progress'] }; // yellow
      case 'Resolved':
        return { width: '100%', color: STATUS_COLORS['Resolved'] }; // green
      default:
        return { width: '0%', color: '#94a3b8' };
    }
  };

  const props = getProgressProps();

  return (
    <div style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '999px', height: '8px', overflow: 'hidden' }}>
      <div style={{ width: props.width, backgroundColor: props.color, height: '100%', transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)', borderRadius: 'inherit' }} />
    </div>
  );
};

export default function AdminDashboard({ complaints = [], updateComplaintStatus }) {
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredComplaints = useMemo(
    () =>
      complaints.filter((complaint) => {
        const matchesType = filterType === 'All' || complaint.type === filterType;
        const matchesStatus = filterStatus === 'All' || complaint.status === filterStatus;
        return matchesType && matchesStatus;
      }),
    [complaints, filterType, filterStatus]
  );

  const stats = useMemo(() => {
    const total = complaints.length;
    const pending = complaints.filter((item) => item.status === 'Pending').length;
    const inProgress = complaints.filter((item) => item.status === 'In Progress').length;
    const resolved = complaints.filter((item) => item.status === 'Resolved').length;
    return { total, pending, inProgress, resolved };
  }, [complaints]);

  const pieData = useMemo(() => [
    { name: 'Pending', value: stats.pending, color: STATUS_COLORS['Pending'] },
    { name: 'In Progress', value: stats.inProgress, color: STATUS_COLORS['In Progress'] },
    { name: 'Resolved', value: stats.resolved, color: STATUS_COLORS['Resolved'] }
  ].filter(d => d.value > 0), [stats]);

  const barData = useMemo(() => {
    const counts = {};
    complaints.forEach(c => {
      counts[c.type] = (counts[c.type] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [complaints]);

  return (
    <main className="page-screen admin-screen">
      <div className="glass-card admin-shell" style={{ width: '100%', maxWidth: '1440px', padding: '2rem' }}>
        <div className="admin-header">
          <div>
            <p className="eyebrow">Admin Dashboard</p>
            <h1>Grievance Operations Center</h1>
          </div>
          <p className="subtext" style={{ maxWidth: '420px' }}>
            Manage complaints with fast filters, live status updates, and a premium city operations layout.
          </p>
        </div>

        <div className="admin-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 280px) 1fr', gap: '2rem' }}>
          {/* Sidebar */}
          <aside className="admin-sidebar" style={{ minHeight: 'auto', alignSelf: 'start', padding: '1.5rem' }}>
            <div className="sidebar-brand" style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '1rem' }}>
              <LayoutDashboard size={28} style={{ color: '#c4b5fd' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '1.1rem' }}>Smart City</strong>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Admin Center</p>
              </div>
            </div>
            <nav className="sidebar-nav" style={{ display: 'grid', gap: '0.5rem' }}>
              <a className="sidebar-link active" href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <LayoutDashboard size={18} />
                Overview
              </a>
              <a className="sidebar-link" href="#reports" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <PieChartIcon size={18} />
                Reports & Charts
              </a>
            </nav>
          </aside>

          {/* Main Content */}
          <section className="admin-main" style={{ display: 'grid', gap: '2rem' }}>
            
            {/* KPI Cards */}
            <div className="card-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
              <div className="stat-card" style={{ borderLeft: '4px solid #3b82f6', background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(255,255,255,0.05))', padding: '1.5rem', borderRadius: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="stat-label" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Total Complaints</span>
                  <LayoutDashboard size={22} color="#3b82f6" />
                </div>
                <strong style={{ fontSize: '2.5rem', display: 'block', marginTop: '0.75rem', color: '#eef2ff' }}>{stats.total}</strong>
              </div>
              <div className="stat-card" style={{ borderLeft: `4px solid ${STATUS_COLORS['Pending']}`, background: 'linear-gradient(135deg, rgba(239,68,68,0.1), rgba(255,255,255,0.05))', padding: '1.5rem', borderRadius: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="stat-label" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Pending</span>
                  <Clock size={22} color={STATUS_COLORS['Pending']} />
                </div>
                <strong style={{ fontSize: '2.5rem', display: 'block', marginTop: '0.75rem', color: '#eef2ff' }}>{stats.pending}</strong>
              </div>
              <div className="stat-card" style={{ borderLeft: `4px solid ${STATUS_COLORS['In Progress']}`, background: 'linear-gradient(135deg, rgba(251,191,36,0.1), rgba(255,255,255,0.05))', padding: '1.5rem', borderRadius: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="stat-label" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>In Progress</span>
                  <Loader2 size={22} color={STATUS_COLORS['In Progress']} className="animate-spin-slow" />
                </div>
                <strong style={{ fontSize: '2.5rem', display: 'block', marginTop: '0.75rem', color: '#eef2ff' }}>{stats.inProgress}</strong>
              </div>
              <div className="stat-card" style={{ borderLeft: `4px solid ${STATUS_COLORS['Resolved']}`, background: 'linear-gradient(135deg, rgba(52,211,153,0.1), rgba(255,255,255,0.05))', padding: '1.5rem', borderRadius: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="stat-label" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Resolved</span>
                  <CheckCircle size={22} color={STATUS_COLORS['Resolved']} />
                </div>
                <strong style={{ fontSize: '2.5rem', display: 'block', marginTop: '0.75rem', color: '#eef2ff' }}>{stats.resolved}</strong>
              </div>
            </div>

            {/* Charts Section */}
            <div id="reports" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }} className="admin-charts-section">
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '28px', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
                <h3 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.1rem', color: '#eef2ff', fontWeight: 600 }}>Status Distribution</h3>
                <div style={{ height: '300px' }}>
                  {pieData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie 
                          data={pieData} 
                          innerRadius={70} 
                          outerRadius={95} 
                          paddingAngle={6} 
                          dataKey="value" 
                          stroke="none"
                          cornerRadius={8}
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip 
                          contentStyle={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', color: '#fff', backdropFilter: 'blur(12px)' }} 
                          itemStyle={{ color: '#fff' }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                      No data available
                    </div>
                  )}
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '28px', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
                <h3 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.1rem', color: '#eef2ff', fontWeight: 600 }}>Complaints by Category</h3>
                <div style={{ height: '300px' }}>
                  {barData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                        <XAxis dataKey="name" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 13}} axisLine={false} tickLine={false} dy={10} />
                        <YAxis tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 13}} axisLine={false} tickLine={false} dx={-10} />
                        <RechartsTooltip 
                          contentStyle={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', color: '#fff', backdropFilter: 'blur(12px)' }}
                          cursor={{fill: 'rgba(255,255,255,0.05)'}}
                        />
                        <Bar dataKey="count" radius={[8, 8, 8, 8]} barSize={40}>
                          {barData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                     <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                      No data available
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Filter and Table Section */}
            <div id="complaints" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '28px', border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              
              {/* Filter Panel */}
              <div className="filter-panel" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
                <div className="filter-group" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <label htmlFor="type-filter" style={{ minWidth: 'max-content', color: 'var(--text-muted)', fontWeight: 500 }}>Category</label>
                  <select id="type-filter" value={filterType} onChange={(e) => setFilterType(e.target.value)} style={{ padding: '0.6rem 1.25rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(0,0,0,0.2)', color: '#fff', cursor: 'pointer' }}>
                    {complaintTypes.map((option) => (
                      <option key={option} value={option} style={{ background: '#0b1229' }}>{option}</option>
                    ))}
                  </select>
                </div>
                <div className="filter-group" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <label htmlFor="status-filter" style={{ minWidth: 'max-content', color: 'var(--text-muted)', fontWeight: 500 }}>Status</label>
                  <select id="status-filter" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{ padding: '0.6rem 1.25rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(0,0,0,0.2)', color: '#fff', cursor: 'pointer' }}>
                    {statusOptions.map((option) => (
                      <option key={option} value={option} style={{ background: '#0b1229' }}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="table-wrapper" style={{ overflowX: 'auto', padding: '1.5rem' }}>
                <table className="admin-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
                  <thead>
                    <tr style={{ color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0 1rem 1rem 1rem', fontWeight: 500 }}>ID</th>
                      <th style={{ padding: '0 1rem 1rem 1rem', fontWeight: 500 }}>Type</th>
                      <th style={{ padding: '0 1rem 1rem 1rem', fontWeight: 500 }}>Title</th>
                      <th style={{ padding: '0 1rem 1rem 1rem', fontWeight: 500 }}>Status</th>
                      <th style={{ padding: '0 1rem 1rem 1rem', fontWeight: 500, width: '25%' }}>Progress</th>
                      <th style={{ padding: '0 1rem 1rem 1rem', fontWeight: 500 }}>Update</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredComplaints.map((complaint) => (
                      <tr key={complaint.id} style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                        <td style={{ padding: '1.25rem 1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                          #{String(complaint.id).slice(-6)}
                        </td>
                        <td style={{ padding: '1.25rem 1rem', fontWeight: 500, color: '#eef2ff' }}>
                          {complaint.type}
                        </td>
                        <td style={{ padding: '1.25rem 1rem', color: 'var(--text-soft)' }}>
                          {complaint.title && complaint.title.length > 30 ? complaint.title.substring(0, 30) + '...' : complaint.title}
                        </td>
                        <td style={{ padding: '1.25rem 1rem' }}>
                          <StatusBadge status={complaint.status} />
                        </td>
                        <td style={{ padding: '1.25rem 1rem' }}>
                          <ProgressBar status={complaint.status} />
                        </td>
                        <td style={{ padding: '1.25rem 1rem' }}>
                          <select
                            className="status-select"
                            value={complaint.status}
                            onChange={(event) => updateComplaintStatus(complaint.id, event.target.value)}
                            style={{ 
                              padding: '0.5rem 1rem', 
                              borderRadius: '12px', 
                              background: 'rgba(255,255,255,0.05)', 
                              border: '1px solid rgba(255,255,255,0.1)',
                              color: '#fff',
                              cursor: 'pointer',
                              width: '100%',
                              minWidth: '120px'
                            }}
                          >
                            <option value="Pending" style={{ background: '#0b1229' }}>Pending</option>
                            <option value="In Progress" style={{ background: '#0b1229' }}>In Progress</option>
                            <option value="Resolved" style={{ background: '#0b1229' }}>Resolved</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                    {filteredComplaints.length === 0 && (
                      <tr>
                        <td colSpan="6" style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                            <LayoutDashboard size={48} style={{ opacity: 0.2 }} />
                            <p>No complaints match your selected filters.</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 980px) {
          .admin-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}} />
    </main>
  );
}
