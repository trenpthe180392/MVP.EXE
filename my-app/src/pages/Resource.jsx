import React, { useState } from 'react';
import { Users, UserPlus, Mail, Phone, ShieldCheck, MoreHorizontal, BarChart3 } from 'lucide-react';

const Resource = () => {
  const [teams] = useState([
    { 
      id: 1, 
      name: 'Team Kỹ thuật', 
      lead: 'Nguyễn Văn A', 
      members: 5, 
      status: 'High Load', 
      tasks: 12,
      color: 'bg-blue-500'
    },
    { 
      id: 2, 
      name: 'Team Hậu cần', 
      lead: 'Trần Thị B', 
      members: 8, 
      status: 'Stable', 
      tasks: 6,
      color: 'bg-emerald-500'
    },
    { 
      id: 3, 
      name: 'Team Đối ngoại', 
      lead: 'Lê Văn C', 
      members: 3, 
      status: 'Available', 
      tasks: 2,
      color: 'bg-purple-500'
    },
  ]);

  const [staffList] = useState([
    { id: 101, name: 'Hoàng Minh', role: 'Sound Engineer', team: 'Kỹ thuật', email: 'minh.h@event.com', performance: 95 },
    { id: 102, name: 'Thu Thủy', role: 'Logistic Coordinator', team: 'Hậu cần', email: 'thuy.t@event.com', performance: 88 },
    { id: 103, name: 'Quốc Bảo', role: 'Stage Manager', team: 'Kỹ thuật', email: 'bao.q@event.com', performance: 92 },
  ]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-700">
      {/* 1. Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Quản lý Nhân sự</h2>
          <p className="text-slate-500 text-sm">Điều phối đội ngũ và phân quyền hệ thống</p>
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2">
          <UserPlus size={18} /> Thêm nhân sự
        </button>
      </div>

      {/* 2. Team Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teams.map((team) => (
          <div key={team.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 ${team.color} opacity-5 -mr-8 -mt-8 rounded-full group-hover:scale-110 transition-transform`} />
            
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg text-white ${team.color}`}>
                <Users size={20} />
              </div>
              <span className={`text-[10px] font-black px-2 py-1 rounded ${
                team.status === 'High Load' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
              }`}>
                {team.status}
              </span>
            </div>
            
            <h4 className="font-bold text-slate-800 text-lg">{team.name}</h4>
            <p className="text-slate-400 text-xs mb-4 uppercase font-bold">Leader: {team.lead}</p>
            
            <div className="flex justify-between items-center pt-4 border-t border-slate-50">
              <div className="text-center">
                <p className="text-slate-400 text-[10px] font-bold uppercase">Thành viên</p>
                <p className="font-black text-slate-700">{team.members}</p>
              </div>
              <div className="text-center border-x px-6">
                <p className="text-slate-400 text-[10px] font-bold uppercase">Tasks</p>
                <p className="font-black text-slate-700">{team.tasks}</p>
              </div>
              <button className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-colors">
                <BarChart3 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Staff Detailed Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <h4 className="font-bold text-slate-800">Danh sách nhân sự chi tiết</h4>
          <div className="flex gap-2">
            <div className="relative">
              <input type="text" placeholder="Tìm tên, email..." className="pl-9 pr-4 py-2 bg-slate-50 border rounded-xl text-sm focus:ring-2 ring-indigo-500 outline-none w-64" />
              <Users size={16} className="absolute left-3 top-2.5 text-slate-400" />
            </div>
          </div>
        </div>

        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[11px] font-black text-slate-400 uppercase">
            <tr>
              <th className="px-6 py-4">Nhân viên</th>
              <th className="px-6 py-4">Vai trò / Team</th>
              <th className="px-6 py-4">Liên hệ</th>
              <th className="px-6 py-4">Hiệu suất (KPI)</th>
              <th className="px-6 py-4">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {staffList.map((staff) => (
              <tr key={staff.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs">
                      {staff.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">{staff.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">ID: #{staff.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-slate-700">{staff.role}</p>
                  <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded font-bold text-slate-500 uppercase">{staff.team}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"><Mail size={16}/></button>
                    <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"><Phone size={16}/></button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden w-24">
                      <div className="h-full bg-indigo-500" style={{ width: `${staff.performance}%` }} />
                    </div>
                    <span className="text-xs font-black text-slate-700">{staff.performance}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl"><MoreHorizontal size={18}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Resource;