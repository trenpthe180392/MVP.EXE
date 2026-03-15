import React, { useState } from 'react';
import { Plus, List, Calendar as CalendarIcon, User, Clock, LayoutDashboard } from 'lucide-react';
import { 
  PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

// Dữ liệu mẫu (Sau này bạn có thể truyền qua props thay vì hardcode ở đây)
const MAJOR_TASKS = [
  { id: 1, name: "Khảo sát địa điểm", startDay: 1, duration: 3, status: "Done", assignee: "Ban Hậu cần", deadline: "12/06/2024", desc: "Liên hệ và khảo sát thực tế 3 địa điểm tiềm năng." },
  { id: 2, name: "Thiết kế Key Visual", startDay: 2, duration: 5, status: "In Process", assignee: "Ban Truyền thông", deadline: "15/06/2024", desc: "Thiết kế bộ nhận diện thương hiệu cho sự kiện." },
  { id: 3, name: "Hợp đồng Nghệ sĩ", startDay: 5, duration: 4, status: "Pending", assignee: "Ban Đối ngoại", deadline: "18/06/2024", desc: "Ký kết hợp đồng với các ca sĩ và khách mời." },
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
  },
  {
    name: "Ban Đối ngoại",
    pieData: [
      { name: 'Done', value: 10, color: '#10b981' },
      { name: 'Process', value: 5, color: '#3b82f6' },
      { name: 'Review', value: 2, color: '#f59e0b' },
      { name: 'Reject', value: 0, color: '#ef4444' },
    ],
    lineData: [
      { day: 'Ngày 1', completed: 0 }, { day: 'Ngày 2', completed: 2 }, { day: 'Ngày 3', completed: 4 }, 
      { day: 'Ngày 4', completed: 7 }, { day: 'Ngày 5', completed: 8 }, { day: 'Ngày 6', completed: 10 }
    ]
  }
];

// Đã bỏ prop currentRole đi vì file này mặc định chỉ dành cho EVENT_LEADER
const EventDetails = () => {
  const [viewMode, setViewMode] = useState('dashboard'); 
  const days = Array.from({ length: 14 }, (_, i) => i + 1);

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Âm nhạc Mùa hè 2024</h2>
          <p className="text-slate-500 text-sm italic">Quản lý Master Calendar & Task List</p>
        </div>
        
        {/* Nút chuyển đổi View Mode */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button 
            onClick={() => setViewMode('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'dashboard' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <LayoutDashboard size={16} /> Dashboard
          </button>
          <button 
            onClick={() => setViewMode('timeline')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'timeline' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <CalendarIcon size={16} /> Timeline
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <List size={16} /> View List
          </button>
        </div>
      </div>

      {/* HIỂN THỊ THEO DASHBOARD */}
      {viewMode === 'dashboard' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {DEPARTMENT_STATS.map((dept, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-6 border-b pb-2 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-500"></span>
                {dept.name}
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="flex flex-col items-center">
                  <h4 className="text-sm font-bold text-slate-500 mb-4 uppercase tracking-wider">Tỷ lệ Trạng thái Task</h4>
                  <div className="w-full h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={dept.pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                          {dept.pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                        <Legend verticalAlign="bottom" height={36}/>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <h4 className="text-sm font-bold text-slate-500 mb-4 uppercase tracking-wider">Tiến độ Hoàn thành</h4>
                  <div className="w-full h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={dept.lineData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} cursor={{ stroke: '#cbd5e1', strokeWidth: 2, strokeDasharray: '3 3' }} />
                        <Line type="monotone" dataKey="completed" name="Task hoàn thành" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6, strokeWidth: 0 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* HIỂN THỊ THEO TIMELINE */}
      {viewMode === 'timeline' && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden animate-in fade-in duration-300">
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <div className="flex border-b bg-slate-50">
                <div className="w-64 p-4 border-r font-bold text-xs text-slate-500 uppercase tracking-widest">Hạng mục</div>
                <div className="flex-1 flex">
                  {days.map(d => <div key={d} className="flex-1 p-4 text-center border-r text-[10px] font-bold text-slate-400">Ngày {d}</div>)}
                </div>
              </div>
              <div className="divide-y">
                {MAJOR_TASKS.map(task => (
                  <div key={task.id} className="flex h-16 items-center hover:bg-slate-50/50 transition-colors">
                    <div className="w-64 p-4 border-r flex flex-col">
                      <span className="font-bold text-slate-700 text-sm">{task.name}</span>
                      <span className="text-[10px] text-indigo-500 font-bold uppercase">{task.assignee}</span>
                    </div>
                    <div className="flex-1 flex relative h-full items-center px-1">
                      <div 
                        className={`absolute h-8 rounded-lg flex items-center px-3 text-[10px] font-black text-white shadow-sm ${
                          task.status === 'Done' ? 'bg-emerald-500' : task.status === 'In Process' ? 'bg-blue-500' : 'bg-amber-500'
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

      {/* HIỂN THỊ THEO DANH SÁCH */}
      {viewMode === 'list' && (
        <div className="grid grid-cols-1 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-black text-slate-500 uppercase">
                <tr>
                  <th className="px-6 py-4">Công việc lớn</th>
                  <th className="px-6 py-4">Ban phụ trách</th>
                  <th className="px-6 py-4">Hạn chót</th>
                  <th className="px-6 py-4">Trạng thái</th>
                  <th className="px-6 py-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MAJOR_TASKS.map(task => (
                  <tr key={task.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800 tracking-tight">{task.name}</span>
                        <span className="text-xs text-slate-400 line-clamp-1">{task.desc}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <User size={14} className="text-indigo-400" /> {task.assignee}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <Clock size={14} className="text-slate-400" /> {task.deadline}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        task.status === 'Done' ? 'bg-emerald-100 text-emerald-600' : 
                        task.status === 'In Process' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'
                      }`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-indigo-600 font-bold text-xs hover:underline uppercase tracking-tighter">Chi tiết</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Nút thêm nhanh - Đã bỏ điều kiện check role, mặc định luôn hiển thị cho Leader */}
      <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold flex items-center justify-center gap-2 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all group">
        <Plus size={20} className="group-hover:rotate-90 transition-transform" />
        Thêm Task lớn vào danh sách
      </button>
    </div>
  );
};

export default EventDetails;