import React, { useState } from 'react';
import { Calendar as CalendarIcon, List, Plus, Paperclip, User, Clock, LayoutDashboard, X } from 'lucide-react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Dữ liệu mock công việc nội bộ của Ban
const initialTasks = [
    { id: 1, name: "Thiết kế Key Visual", startDay: 1, duration: 4, deadline: "15/06/2026", status: "In Process", desc: "Thiết kế bộ nhận diện thương hiệu sự kiện.", assignee: "Nguyễn Văn A", file: "KV_draft.pdf" },
    { id: 2, name: "Lên kế hoạch Content", startDay: 3, duration: 3, deadline: "17/06/2026", status: "Pending", desc: "Chuẩn bị bài post mạng xã hội phase 1.", assignee: "Trần Thị B", file: "Content_Plan.xlsx" },
    { id: 3, name: "Duyệt thiết kế Banner", startDay: 6, duration: 2, deadline: "20/06/2026", status: "Done", desc: "Banner quảng cáo ngoài trời.", assignee: "Lê Văn C", file: "Banner_final.png" },
    { id: 4, name: "Sửa feedback Video", startDay: 8, duration: 3, deadline: "23/06/2026", status: "Rejected", desc: "Sửa lại video teaser theo feedback của BTC.", assignee: "Nguyễn Văn A", file: "Teaser_v2.mp4" },
];

// Dữ liệu mock cho Biểu đồ
const mockStats = {
    pieData: [
        { name: 'Done', value: 20, color: '#10b981' },
        { name: 'In Process', value: 12, color: '#3b82f6' },
        { name: 'Pending', value: 5, color: '#94a3b8' },
        { name: 'Rejected', value: 1, color: '#ef4444' },
    ],
    lineData: [
        { day: 'Ngày 1', completed: 1 }, { day: 'Ngày 2', completed: 4 }, { day: 'Ngày 3', completed: 9 },
        { day: 'Ngày 4', completed: 12 }, { day: 'Ngày 5', completed: 18 }, { day: 'Ngày 6', completed: 20 }
    ]
};

const STATUS_COLORS = {
    "Pending": "bg-slate-100 text-slate-600 border-slate-200",
    "In Process": "bg-blue-100 text-blue-700 border-blue-200",
    "Done": "bg-emerald-100 text-emerald-700 border-emerald-200",
    "Rejected": "bg-red-100 text-red-700 border-red-200"
};

const TIMELINE_BG_COLORS = {
    "Pending": "bg-slate-400",
    "In Process": "bg-blue-500",
    "Done": "bg-emerald-500",
    "Rejected": "bg-red-500"
};

const TeamDashboard = ({ currentTeam = "Ban Truyền thông" }) => {
    const [viewMode, setViewMode] = useState('dashboard'); // Mặc định mở tab dashboard trước
    const [tasks, setTasks] = useState(initialTasks);
    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);

    const days = Array.from({ length: 14 }, (_, i) => i + 1);

    const goToTaskDetail = (task) => {
        setSelectedTask(task);
    };

    return (
        <div className="space-y-6 animate-in slide-in-from-right duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Quản lý công việc - {currentTeam}</h2>
                    <p className="text-slate-500 text-sm italic">Theo dõi Thống kê, Timeline và chi tiết Task của ban</p>
                </div>

                <div className="flex items-center gap-3">
                    {/* 3 Nút chuyển Tab */}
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
                            <List size={16} /> Task List
                        </button>
                    </div>

                    <button
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-sm hover:bg-indigo-700 transition-colors"
                    >
                        <Plus size={16} /> Thêm Task
                    </button>
                </div>
            </div>

            {/* VIEW 1: DASHBOARD (Biểu đồ) */}
            {viewMode === 'dashboard' && (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in duration-300">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="flex flex-col items-center">
                            <h4 className="text-sm font-bold text-slate-500 mb-4 uppercase">Tỷ lệ Trạng thái</h4>
                            <div className="w-full h-[250px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={mockStats.pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                                            {mockStats.pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                        </Pie>
                                        <Tooltip />
                                        <Legend verticalAlign="bottom" />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="flex flex-col items-center">
                            <h4 className="text-sm font-bold text-slate-500 mb-4 uppercase">Tiến độ Hoàn thành</h4>
                            <div className="w-full h-[250px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={mockStats.lineData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                        <Tooltip cursor={{ stroke: '#cbd5e1', strokeDasharray: '3 3' }} />
                                        <Line type="monotone" dataKey="completed" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* VIEW 2: TIMELINE */}
            {viewMode === 'timeline' && (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden animate-in fade-in duration-300">
                    <div className="p-4 bg-slate-50 border-b flex justify-between items-center text-sm text-slate-500">
                        <span className="italic">Gợi ý: Nhấn vào các thanh Task (Tag) để xem chi tiết.</span>
                    </div>
                    <div className="overflow-x-auto">
                        <div className="min-w-[800px]">
                            <div className="flex border-b bg-slate-50">
                                <div className="w-48 p-4 border-r font-bold text-xs text-slate-500 uppercase tracking-widest">Thành viên</div>
                                <div className="flex-1 flex">
                                    {days.map(d => <div key={d} className="flex-1 p-3 text-center border-r text-[10px] font-bold text-slate-400">Ngày {d}</div>)}
                                </div>
                            </div>
                            <div className="divide-y relative">
                                {tasks.map(task => (
                                    <div key={task.id} className="flex h-16 items-center hover:bg-slate-50 transition-colors group">
                                        <div className="w-48 p-4 border-r flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                                                {task.assignee.charAt(0)}
                                            </div>
                                            <span className="font-bold text-slate-700 text-xs truncate">{task.assignee}</span>
                                        </div>
                                        <div className="flex-1 flex relative h-full items-center px-1">
                                            {days.map(d => <div key={`grid-${d}`} className="flex-1 h-full border-r border-slate-100 last:border-0" />)}

                                            <div
                                                onClick={() => goToTaskDetail(task)}
                                                className={`absolute h-10 rounded-lg flex flex-col justify-center px-3 shadow-sm cursor-pointer hover:ring-2 hover:ring-offset-1 hover:ring-indigo-300 transition-all ${TIMELINE_BG_COLORS[task.status]}`}
                                                style={{
                                                    left: `${(task.startDay - 1) * (100 / 14)}%`,
                                                    width: `${task.duration * (100 / 14)}%`,
                                                    zIndex: 10
                                                }}
                                            >
                                                <span className="text-[11px] font-bold text-white truncate leading-tight">{task.name}</span>
                                                <div className="flex justify-between items-center text-white/80 text-[9px] font-medium mt-0.5">
                                                    <span>{task.deadline}</span>
                                                    <span className="uppercase">{task.status}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* VIEW 3: TASK LIST */}
            {viewMode === 'list' && (
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm animate-in fade-in">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-black text-slate-500 uppercase">
                            <tr>
                                <th className="px-6 py-4">Tên Task & Mô tả</th>
                                <th className="px-6 py-4">Người phụ trách</th>
                                <th className="px-6 py-4">Hạn chót</th>
                                <th className="px-6 py-4">File đính kèm</th>
                                <th className="px-6 py-4">Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {tasks.map(task => (
                                <tr
                                    key={task.id}
                                    onClick={() => goToTaskDetail(task)}
                                    className="hover:bg-indigo-50/50 cursor-pointer transition-colors group"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">{task.name}</span>
                                            <span className="text-xs text-slate-400 line-clamp-1 mt-1">{task.desc}</span>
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
                                        {task.file ? (
                                            <span className="flex items-center gap-1.5 text-xs text-blue-600 hover:underline">
                                                <Paperclip size={12} /> {task.file}
                                            </span>
                                        ) : (
                                            <span className="text-xs text-slate-300 italic">Không có</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full border text-[10px] font-black uppercase ${STATUS_COLORS[task.status]}`}>
                                            {task.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* MODAL THÊM TASK */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-4 border-b flex justify-between items-center bg-slate-50">
                            <h3 className="font-bold text-lg text-slate-800">Tạo Task Mới</h3>
                            <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-red-500 transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Tên Task</label>
                                <input type="text" className="w-full border rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Nhập tên công việc..." />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Mô tả</label>
                                <textarea className="w-full border rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" rows="3" placeholder="Chi tiết công việc..."></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Người nhận (Assignee)</label>
                                    <select className="w-full border rounded-xl px-4 py-2 text-sm outline-none">
                                        <option>Nguyễn Văn A</option>
                                        <option>Trần Thị B</option>
                                        <option>Lê Văn C</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Trạng thái</label>
                                    <select className="w-full border rounded-xl px-4 py-2 text-sm outline-none">
                                        <option>Pending</option>
                                        <option>In Process</option>
                                        <option>Done</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">File đính kèm</label>
                                <div className="border-2 border-dashed rounded-xl p-4 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                                    <Paperclip size={20} className="mx-auto text-slate-400 mb-2" />
                                    <span className="text-xs text-slate-500">Kéo thả file hoặc click để tải lên</span>
                                </div>
                            </div>
                        </div>
                        <div className="px-6 py-4 border-t bg-slate-50 flex justify-end gap-3">
                            <button onClick={() => setShowAddModal(false)} className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-200 transition-colors">Hủy</button>
                            <button onClick={() => { alert('Đã lưu task!'); setShowAddModal(false); }} className="px-6 py-2 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm">
                                Tạo Task
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL TASK DETAIL */}
            {selectedTask && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-start bg-slate-50">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <span className={`px-2.5 py-1 rounded-full border text-[10px] font-black uppercase ${STATUS_COLORS[selectedTask.status]}`}>
                                        {selectedTask.status}
                                    </span>
                                    <span className="text-xs font-bold text-slate-400">ID: TASK-{selectedTask.id}</span>
                                </div>
                                <h3 className="font-bold text-xl text-slate-800">{selectedTask.name}</h3>
                            </div>
                            <button onClick={() => setSelectedTask(null)} className="p-1.5 bg-slate-200 text-slate-500 rounded-lg hover:bg-red-100 hover:text-red-600 transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6 grid grid-cols-3 gap-6">
                            <div className="col-span-2 space-y-6">
                                <div>
                                    <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Mô tả công việc</h4>
                                    <div className="p-4 bg-slate-50 rounded-xl text-sm text-slate-700 leading-relaxed border border-slate-100">
                                        {selectedTask.desc}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Tài liệu đính kèm</h4>
                                    {selectedTask.file ? (
                                        <div className="flex items-center justify-between p-3 border rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Paperclip size={16} /></div>
                                                <span className="text-sm font-medium text-slate-700">{selectedTask.file}</span>
                                            </div>
                                            <span className="text-xs font-bold text-blue-600">Tải xuống</span>
                                        </div>
                                    ) : (
                                        <p className="text-sm text-slate-400 italic">Không có tài liệu đính kèm.</p>
                                    )}
                                </div>
                            </div>
                            <div className="col-span-1 space-y-5 border-l pl-6">
                                <div>
                                    <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-1">Người phụ trách</h4>
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">{selectedTask.assignee.charAt(0)}</div>
                                        <span className="text-sm font-bold text-slate-700">{selectedTask.assignee}</span>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-1">Hạn chót (Deadline)</h4>
                                    <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                        <Clock size={16} className="text-orange-500" />{selectedTask.deadline}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-1">Trạng thái</h4>
                                    <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500" defaultValue={selectedTask.status}>
                                        <option value="Pending">Pending</option>
                                        <option value="In Process">In Process</option>
                                        <option value="Done">Done</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="px-6 py-4 border-t bg-slate-50 flex justify-end gap-3">
                            <button onClick={() => setSelectedTask(null)} className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-200 transition-colors">Đóng</button>
                            <button onClick={() => { alert('Đã lưu thay đổi!'); setSelectedTask(null); }} className="px-6 py-2 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm">Lưu cập nhật</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TeamDashboard;