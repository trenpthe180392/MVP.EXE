import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import EventDetails from './pages/EventDetails';
import TeamDashboard from './pages/TeamDashboard'; // Thêm trang của Team Lead
import CreateEvent from './pages/CreateEvent';
import Finance from './pages/Finance';
import RunOfShow from './pages/RunOfShow';
import IssueTracking from './pages/IssueTracking';
import Resource from './pages/Resource';
import Orders from './pages/Orders';
import MyTasks from './pages/MyTasks';
import TeamResourceManage from './pages/TeamResourceManage';

import Sidebar from './components/Sidebar';

const ROLES = {
  LEADER: { id: 'EVENT_LEADER', label: 'Event Leader', color: 'bg-purple-600' },
  TEAM: { id: 'TEAM_LEADER', label: 'Team Lead', color: 'bg-blue-600' },
  MEMBER: { id: 'MEMBER', label: 'Staff Member', color: 'bg-slate-600' }
};

// Dữ liệu mock tạm thời cho TeamDashboard để chạy test giao diện
const mockTeamTasks = [
  { id: 2, name: "Thiết kế Key Visual", duration: 5, status: "In Process", deadline: "15/06/2026", desc: "Thiết kế bộ nhận diện thương hiệu cho sự kiện." },
  { id: 3, name: "Lên kế hoạch Content", duration: 4, status: "Review", deadline: "17/06/2026", desc: "Chuẩn bị các bài post mạng xã hội phase 1." }
];

const mockTeamStats = {
  pieData: [
    { name: 'Done', value: 20, color: '#10b981' },
    { name: 'Process', value: 12, color: '#3b82f6' },
    { name: 'Review', value: 5, color: '#f59e0b' },
    { name: 'Reject', value: 1, color: '#ef4444' },
  ],
  lineData: [
    { day: 'Ngày 1', completed: 1 }, { day: 'Ngày 2', completed: 4 }, { day: 'Ngày 3', completed: 9 },
    { day: 'Ngày 4', completed: 12 }, { day: 'Ngày 5', completed: 18 }, { day: 'Ngày 6', completed: 20 }
  ]
};

function App() {
  const [currentRole, setCurrentRole] = useState(ROLES.LEADER);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentUser] = useState("Hoàng Minh");

  const [events, setEvents] = useState([
    { id: 1, name: 'Music Festival 2026', type: 'Âm nhạc', status: 'Running', start: '10/06', end: '15/06', pos: 'Hà Nội' },
    { id: 2, name: 'Tech Workshop', type: 'Hội thảo', status: 'Planting', start: '20/07', end: '22/07', pos: 'Hồ Chí Minh' },
    { id: 3, name: 'Year End Party', type: 'Nội bộ', status: 'Done', start: '25/12', end: '26/12', pos: 'Đà Nẵng' },
  ]);

  const addNewEvent = (newEvent) => {
    const eventWithId = {
      ...newEvent,
      id: Date.now(),
      status: 'Planting',
      start: newEvent.start || 'TBD',
      end: newEvent.end || 'TBD',
      pos: newEvent.pos || 'Chưa xác định'
    };
    setEvents([eventWithId, ...events]);
    setActiveTab('dashboard');
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <Sidebar
        currentRole={currentRole.id}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center justify-between px-8">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">MVP Phase 1.0</span>
          <div className="flex items-center gap-3 bg-slate-100 p-1.5 rounded-xl">
            {Object.values(ROLES).map(role => (
              <button
                key={role.id}
                onClick={() => { setCurrentRole(role); setActiveTab('dashboard'); }}
                className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all ${currentRole.id === role.id ? `${role.color} text-white shadow-sm` : 'text-slate-500 hover:text-slate-800'
                  }`}
              >
                {role.label}
              </button>
            ))}
          </div>
        </header>

        <main className="p-8 overflow-auto flex-1">
          {activeTab === 'dashboard' && (
            <Dashboard
              events={events}
              currentRole={currentRole.id}
              onOpenCreate={() => setActiveTab('create_event')}
            />
          )}

          {activeTab === 'create_event' && <CreateEvent onCreateSuccess={addNewEvent} />}

          {/* DÀNH CHO EVENT LEADER: Xem chi tiết toàn bộ sự kiện */}
          {activeTab === 'event_detail' && currentRole.id === 'EVENT_LEADER' && (
            <EventDetails />
          )}

          {/* DÀNH CHO TEAM LEAD: Xem Dashboard/Timeline công việc của ban mình */}
          {activeTab === 'team_dashboard' && currentRole.id === 'TEAM_LEADER' && (
            <TeamDashboard currentTeam="Ban Truyền thông" />
          )}

          {activeTab === 'finance' && (
            <Finance
              currentRole={currentRole.id}
              currentUserTeam="Hậu Cần A"
            />
          )}
          {activeTab === 'run_of_show' && <RunOfShow />}

          {activeTab === 'issue' && (
            <IssueTracking currentRole={currentRole.id} currentUser={currentUser} />
          )}

          {activeTab === 'resource' && currentRole.id === 'EVENT_LEADER' && (
            <Resource currentRole={currentRole.id} />
          )}

          {activeTab === 'resource' && currentRole.id === 'TEAM_LEADER' && (
            <TeamResourceManage currentRole={currentRole.id} teamName="Team Hậu Cần A" />
          )}

          {activeTab === 'orders' && (
            <Orders
              currentRole={currentRole.id}
              currentUser={currentUser}
              currentUserTeam="Hậu Cần A"
            />
          )}

          {activeTab === 'my_tasks' && (
            <MyTasks currentUser={currentUser} currentRole={currentRole.id} />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;