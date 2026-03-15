import React, { useState } from 'react';
import { 
  Plus, List, Calendar as CalendarIcon, User, Clock, 
  LayoutDashboard, Users, UserPlus, ArrowRightLeft, ShieldCheck, Zap
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

// --- DỮ LIỆU MẪU ĐẦY ĐỦ ---
const MAJOR_TASKS = [
  { id: 1, name: "Khảo sát địa điểm", startDay: 1, duration: 3, status: "Done", assignee: "Ban Hậu cần", deadline: "12/06/2024", desc: "Liên hệ và khảo sát thực tế 3 địa điểm tiềm năng." },
  { id: 2, name: "Thiết kế Key Visual", startDay: 2, duration: 5, status: "In Process", assignee: "Ban Truyền thông", deadline: "15/06/2024", desc: "Thiết kế bộ nhận diện thương hiệu cho sự kiện." },
  { id: 3, name: "Hợp đồng Nghệ sĩ", startDay: 5, duration: 4, status: "Pending", assignee: "Ban Đối ngoại", deadline: "18/06/2024", desc: "Ký kết hợp đồng với các ca sĩ và khách mời." },
];

const TEAMS_RESOURCES = [
  { 
    id: 'hc', name: "Ban Hậu cần", leader: "Nguyễn Văn A", 
    members: [
      { id: 201, name: "Trần Hùng", role: "Vận chuyển", status: "Active" },
      { id: 202, name: "Lê Lan", role: "Set up", status: "Active" }
    ]
  },
  { 
    id: 'tt', name: "Ban Truyền thông", leader: "Trần Thị B", 
    members: [
      { id: 301, name: "Phạm Minh", role: "Designer", status: "Busy" },
      { id: 302, name: "Hoàng Yến", role: "Social Manager", status: "Active" }
    ]
  },
  { 
    id: 'dn', name: "Ban Đối ngoại", leader: "Lê Văn C", 
    members: [
      { id: 401, name: "Minh Tú", role: "Sponsorship", status: "Active" }
    ]
  }
];

const DEPARTMENT_STATS = [
  {
    name: "Ban Hậu cần",
    pieData: [
      { name: 'Done', value: 15, color: '#10b981' },
      { name: 'Process', value: 8, color: '#3b82f6' },
      { name: 'Review', value: 4, color: '#f59e0b' },
      { name: 'Reject', value: 2, color: '#ef4444' },
    ],
    lineData: [
      { day: 'Ngày 1', completed: 2 }, { day: 'Ngày 2', completed: 5 }, { day: 'Ngày 3', completed: 3 }, 
      { day: 'Ngày 4', completed: 8 }, { day: 'Ngày 5', completed: 10 }, { day: 'Ngày 6', completed: 15 }
    ]
  },
  {
    name: "Ban Truyền thông",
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
  }
];

const EventDetails = () => {
  const [viewMode, setViewMode] = useState('dashboard'); 
  const days = Array.from({ length: 14 }, (_, i) => i + 1);

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500">
      
      {/* --- HEADER & NAVIGATION --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-800 uppercase italic tracking-tighter">Âm nhạc Mùa hè 2024</h2>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest opacity-60">Quản lý Master Operations</p>
        </div>
        
        <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
          <button 
            onClick={() => setViewMode('dashboard')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase transition-all ${viewMode === 'dashboard' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <LayoutDashboard size={16} /> Thống kê
          </button>
          <button 
            onClick={() => setViewMode('timeline')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase transition-all ${viewMode === 'timeline' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <CalendarIcon size={16} /> Timeline
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase transition-all ${viewMode === 'list' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <List size={16} /> View List
          </button>
          <button 
            onClick={() => setViewMode('resources')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase transition-all ${viewMode === 'resources' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Users size={16} /> Nhân sự
          </button>
        </div>
      </div>

      {/* --- VIEW: DASHBOARD --- */}
      {viewMode === 'dashboard' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {DEPARTMENT_STATS.map((dept, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-3xl shadow-sm p-8">
              <h3 className="text-lg font-black text-slate-800 mb-8 border-b border-slate-50 pb-4 flex items-center gap-3 uppercase italic">
                <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
                {dept.name}
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="flex flex-col items-center">
                  <h4 className="text-[10px] font-black text-slate-400 mb-6 uppercase tracking-[0.2em]">Cơ cấu trạng thái Task</h4>
                  <div className="w-full h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={dept.pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={8} dataKey="value">
                          {dept.pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <h4 className="text-[10px] font-black text-slate-400 mb-6 uppercase tracking-[0.2em]">Biểu đồ hoàn thành theo ngày</h4>
                  <div className="w-full h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={dept.lineData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }} />
                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        <Line type="monotone" dataKey="completed" stroke="#6366f1" strokeWidth={4} dot={{ r: 6, fill: '#6366f1', strokeWidth: 3, stroke: '#fff' }} activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- VIEW: TIMELINE --- */}
      {viewMode === 'timeline' && (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden animate-in fade-in duration-300">
          <div className="overflow-x-auto">
            <div className="min-w-[1000px]">
              <div className="flex border-b bg-slate-50/50">
                <div className="w-72 p-5 border-r font-black text-[10px] text-slate-400 uppercase tracking-widest">Hạng mục chiến dịch</div>
                <div className="flex-1 flex">
                  {days.map(d => <div key={d} className="flex-1 p-5 text-center border-r border-slate-100 text-[10px] font-black text-slate-400">D{d}</div>)}
                </div>
              </div>
              <div className="divide-y divide-slate-50">
                {MAJOR_TASKS.map(task => (
                  <div key={task.id} className="flex h-20 items-center hover:bg-slate-50/50 transition-colors">
                    <div className="w-72 p-5 border-r flex flex-col">
                      <span className="font-black text-slate-700 text-sm uppercase tracking-tighter">{task.name}</span>
                      <span className="text-[10px] text-indigo-500 font-bold uppercase">{task.assignee}</span>
                    </div>
                    <div className="flex-1 flex relative h-full items-center px-2">
                      <div 
                        className={`absolute h-10 rounded-2xl flex items-center px-4 text-[10px] font-black text-white shadow-lg shadow-indigo-100 ${
                          task.status === 'Done' ? 'bg-emerald-500' : task.status === 'In Process' ? 'bg-indigo-500' : 'bg-amber-500'
                        }`}
                        style={{
                          left: `${(task.startDay - 1) * (100 / 14)}%`,
                          width: `${task.duration * (100 / 14)}%`
                        }}
                      >
                        {task.status}
                      </div>
                      {days.map(d => <div key={d} className="flex-1 h-full border-r border-slate-50 last:border-0" />)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- VIEW: LIST --- */}
      {viewMode === 'list' && (
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm animate-in fade-in">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <tr>
                <th className="px-8 py-5">Công việc lớn</th>
                <th className="px-8 py-5">Ban phụ trách</th>
                <th className="px-8 py-5">Hạn chót</th>
                <th className="px-8 py-5">Trạng thái</th>
                <th className="px-8 py-5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MAJOR_TASKS.map(task => (
                <tr key={task.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="font-black text-slate-800 uppercase text-sm tracking-tight">{task.name}</span>
                      <span className="text-xs text-slate-400 font-medium">{task.desc}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="flex items-center gap-2 text-xs font-black text-slate-600 uppercase">
                      <User size={14} className="text-indigo-500" /> {task.assignee}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-xs font-bold text-slate-500">{task.deadline}</td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase ${
                      task.status === 'Done' ? 'bg-emerald-50 text-emerald-600' : 
                      task.status === 'In Process' ? 'bg-indigo-50 text-indigo-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-indigo-600 font-black text-[10px] uppercase hover:underline">Chi tiết</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* --- VIEW: NHÂN SỰ (RESOURCES) --- */}
      {viewMode === 'resources' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in slide-in-from-bottom-4 duration-500">
          {TEAMS_RESOURCES.map((team) => (
            <div key={team.id} className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm hover:border-indigo-400 transition-all group">
              <div className="p-7 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-indigo-600 text-white rounded-[1.25rem] flex items-center justify-center shadow-xl shadow-indigo-100 group-hover:rotate-6 transition-all">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 uppercase text-base tracking-tight">{team.name}</h4>
                    <div className="flex items-center gap-1.5 text-indigo-600 mt-1">
                       <ShieldCheck size={14} />
                       <p className="text-[10px] font-black uppercase tracking-widest">LEADER: {team.leader}</p>
                    </div>
                  </div>
                </div>
                <button className="p-3 bg-white rounded-2xl text-slate-400 hover:text-indigo-600 shadow-sm border border-slate-100 hover:scale-110 transition-all">
                  <UserPlus size={20} />
                </button>
              </div>

              <div className="p-7 space-y-4">
                <p className="text-[9px] font-black text-slate-300 uppercase italic tracking-[0.2em] text-center">Đội ngũ trực thuộc chiến dịch</p>
                {team.members.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-[1.5rem] group/item hover:bg-white border border-transparent hover:border-indigo-100 transition-all shadow-sm hover:shadow-md">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-50 rounded-full border-2 border-white flex items-center justify-center font-black text-indigo-600 text-[10px]">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-700 uppercase leading-none mb-1">{member.name}</p>
                        <p className="text-[9px] font-bold text-slate-400 uppercase">Vai trò: {member.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className={`w-2 h-2 rounded-full ${member.status === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
                       <ArrowRightLeft size={16} className="text-slate-300 group-hover/item:text-indigo-600 cursor-pointer" />
                    </div>
                  </div>
                ))}
                
                <button className="w-full py-4 border-2 border-dashed border-slate-100 rounded-[1.5rem] text-[10px] font-black text-slate-400 uppercase hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all flex items-center justify-center gap-2 mt-4">
                   <Plus size={16} /> Gán nhân sự vào {team.name}
                </button>
              </div>
            </div>
          ))}

          {/* Nút thiết lập Ban mới */}
          <button className="border-4 border-dashed border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center p-12 hover:bg-slate-50 group transition-all">
             <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-slate-200 shadow-sm mb-4 group-hover:text-indigo-500 group-hover:scale-110 transition-all">
                <Zap size={32} />
             </div>
             <p className="font-black text-slate-300 group-hover:text-indigo-400 text-[10px] uppercase tracking-widest italic">Thiết lập thêm phân ban mới</p>
          </button>
        </div>
      )}
      
      {/* --- FOOTER ACTION --- */}
      <div className="pt-4">
        <button className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3 hover:bg-indigo-600 shadow-2xl shadow-indigo-200 transition-all active:scale-[0.98]">
          <Plus size={20} />
          {viewMode === 'resources' ? 'Thành lập phân ban chiến lược' : 'Thêm hạng mục Master Task'}
        </button>
      </div>

    </div>
  );
};

export default EventDetails;