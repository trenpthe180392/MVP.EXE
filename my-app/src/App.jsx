import React, { useState, useMemo } from 'react';
import Dashboard from './pages/Dashboard';
import EventDetails from './pages/EventDetails';
import TeamDashboard from './pages/TeamDashboard';
import CreateEvent from './pages/CreateEvent';
import Finance from './pages/Finance';
import RunOfShow from './pages/RunOfShow';
import IssueTracking from './pages/IssueTracking';
import Orders from './pages/Orders';
import MyTasks from './pages/MyTasks';
import TeamResourceManage from './pages/TeamResourceManage';
import Sidebar from './components/Sidebar';

const ROLES = {
  LEADER: { id: 'EVENT_LEADER', label: 'Event Leader', color: 'bg-purple-600' },
  TEAM: { id: 'TEAM_LEADER', label: 'Team Lead', color: 'bg-blue-600' },
  MEMBER: { id: 'MEMBER', label: 'Staff Member', color: 'bg-slate-600' }
};

function App() {
  // --- STATES ---
  const [currentRole, setCurrentRole] = useState(ROLES.LEADER);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [currentUser] = useState("Hoàng Minh");

  // Dữ liệu sự kiện tập trung
  const [events, setEvents] = useState([
    {
      id: 1,
      name: 'Music Festival 2026',
      type: 'Âm nhạc',
      status: 'Running',
      start: '10/06/2026',
      end: '15/06/2026',
      pos: 'Sân vận động Mỹ Đình',
      tasks: [{ id: 1, task: 'Lắp sân khấu', team: 'Kỹ thuật', status: 'Done' }],
      teams: [{ name: 'Hậu cần', leader: 'An' }, { name: 'An ninh', leader: 'Bình' }]
    },
    {
      id: 2,
      name: 'Tech Workshop',
      type: 'Hội thảo',
      status: 'Planting',
      start: '20/07/2026',
      end: '22/07/2026',
      pos: 'Gem Center',
      tasks: [],
      teams: []
    }
  ]);

  // --- LOGIC XỬ LÝ ---

  // Tìm sự kiện đang được chọn để truyền vào EventDetails
  const selectedEvent = useMemo(() =>
    events.find(e => e.id === selectedEventId) || events[0]
    , [events, selectedEventId]);

  // Thêm sự kiện mới từ CreateEvent
  const addNewEvent = (fullEventData) => {
    // fullEventData là object từ CreateEvent gửi về (có basic, tasks, teams, risks)

    const formattedEvent = {
      id: Date.now(),
      // Lấy tên từ object basic của Pro Creator
      name: fullEventData.basic?.name || "Sự kiện không tên",
      type: fullEventData.basic?.type || "General",
      status: 'Planning', // Mặc định khi mới tạo
      start: fullEventData.basic?.date || 'TBD',
      end: 'TBD',
      pos: fullEventData.basic?.location || 'Chưa xác định',

      // Lưu trữ toàn bộ các mảng dữ liệu chuyên sâu để dùng cho trang chi tiết
      tasks: fullEventData.tasks || [],
      teams: fullEventData.teams || [],
      risks: fullEventData.risks || [],
      budget: fullEventData.budget || { total: 0 }
    };

    // Cập nhật vào danh sách events
    setEvents(prevEvents => [formattedEvent, ...prevEvents]);

    // Quan trọng: Chuyển tab về dashboard để xem kết quả
    setActiveTab('dashboard');
  };

  // Hàm chọn sự kiện để xem chi tiết
  const handleSelectEvent = (event) => {
    setSelectedEventId(event.id);
    setActiveTab('event_detail');
  };

  return (
  // Thêm w-full và bỏ các class giới hạn chiều rộng
  <div className="flex h-screen w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">

    {/* SIDEBAR: Đã được fix màu sáng và gọn gàng */}
    <Sidebar
      currentRole={currentRole.id}
      activeTab={activeTab}
      setActiveTab={(tab) => {
        setActiveTab(tab);
        if (tab === 'dashboard') setSelectedEventId(null);
      }}
    />

    {/* VÙNG NỘI DUNG CHÍNH: Phải có flex-1 để chiếm hết chiều rộng còn lại */}
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

      {/* HEADER */}
      <header className="h-20 bg-white border-b flex items-center justify-between px-10 shrink-0 shadow-sm z-10">
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em]">Event Management System</span>
          <h2 className="text-sm font-bold text-slate-400">Workspace: {currentUser}</h2>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          {Object.values(ROLES).map(role => (
            <button
              key={role.id}
              onClick={() => {
                setCurrentRole(role);
                setActiveTab('dashboard');
              }}
              className={`px-5 py-2 text-[10px] font-black rounded-xl transition-all duration-300 ${
                currentRole.id === role.id
                ? `${role.color} text-white shadow-lg shadow-indigo-100 scale-105`
                : 'text-slate-400 hover:bg-white hover:text-slate-600'
              }`}
            >
              {role.label}
            </button>
          ))}
        </div>
      </header>

      {/* MAIN CONTENT AREA: max-w-none để tràn màn hình */}
      <main className="p-8 overflow-auto flex-1 bg-slate-50/50">
        <div className="w-full h-full"> {/* Bỏ max-w-[1600px] nếu muốn tràn hẳn, hoặc giữ nếu muốn cân đối */}

          {activeTab === 'dashboard' && (
            <Dashboard events={events} currentRole={currentRole.id} onOpenCreate={() => setActiveTab('create_event')} onSelectEvent={handleSelectEvent} />
          )}

          {activeTab === 'create_event' && <CreateEvent onCreateSuccess={addNewEvent} />}

          {activeTab === 'event_detail' && <EventDetails event={selectedEvent} />}

          {activeTab === 'team_dashboard' && currentRole.id === 'TEAM_LEADER' && (
            <TeamDashboard currentTeam="Ban Truyền thông" event={selectedEvent} />
          )}

          {activeTab === 'finance' && <Finance currentRole={currentRole.id} event={selectedEvent} currentUserTeam="Hậu Cần A" />}

          {activeTab === 'run_of_show' && <RunOfShow event={selectedEvent} />}

          {activeTab === 'issue' && <IssueTracking currentRole={currentRole.id} currentUser={currentUser} />}

          {/* CHỈ TEAM LEADER MỚI THẤY TAB RESOURCE NÀY */}
          {activeTab === 'resource' && currentRole.id === 'TEAM_LEADER' && (
            <TeamResourceManage teamName="Team Hậu Cần A" />
          )}

          {activeTab === 'orders' && <Orders currentRole={currentRole.id} currentUser={currentUser} currentUserTeam="Hậu Cần A" />}

          {activeTab === 'my_tasks' && <MyTasks currentUser={currentUser} currentRole={currentRole.id} />}

        </div>
      </main>
    </div>
  </div>
);
}

export default App;