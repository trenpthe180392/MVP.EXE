import React, { useState } from 'react';
import { Users, Shield, Search, Plus, MoreHorizontal, Mail, Phone } from 'lucide-react';

// Nhận currentRole và currentUserTeam (Tên team mà user đang quản lý) từ hệ thống đăng nhập
const ResourceManage = ({ currentRole, currentUserTeam = 'Hậu Cần A' }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Dữ liệu giả lập TOÀN BỘ nhân sự trong sự kiện
  const [allMembers] = useState([
    { id: 'M1', name: 'Hoàng Minh', role: 'Chuyên viên Setup', team: 'Hậu Cần A', email: 'minh@event.com' },
    { id: 'M2', name: 'Thu Thủy', role: 'Thư ký', team: 'Hậu Cần A', email: 'thuy@event.com' },
    { id: 'M3', name: 'Trần Việt', role: 'Kỹ thuật Âm thanh', team: 'Kỹ Thuật', email: 'viet@event.com' },
    { id: 'M4', name: 'Lê Nam', role: 'Quay phim', team: 'Media', email: 'nam@event.com' },
  ]);

  // 🔴 LOGIC PHÂN QUYỀN QUAN TRỌNG NHẤT NẰM Ở ĐÂY:
  // Nếu là EVENT_LEADER -> Lấy tất cả. Nếu là TEAM_LEADER -> Lọc đúng team của họ.
  const authorizedMembers = currentRole === 'EVENT_LEADER' 
    ? allMembers 
    : allMembers.filter(member => member.team === currentUserTeam);

  // Lọc thêm theo thanh tìm kiếm
  const displayedMembers = authorizedMembers.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left pb-10">
      {/* HEADER TỰ ĐỘNG THAY ĐỔI THEO ROLE */}
      <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl flex justify-between items-center relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-2 bg-indigo-500/20 w-fit px-3 py-1 rounded-full border border-indigo-500/30">
            <Users size={14} className="text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-200">
              {currentRole === 'EVENT_LEADER' ? 'Toàn bộ sự kiện' : `Team: ${currentUserTeam}`}
            </span>
          </div>
          <h2 className="text-3xl font-black tracking-tighter italic uppercase">
            {currentRole === 'EVENT_LEADER' ? 'Quản lý Tổng Nhân Sự' : 'Quản lý Nhân Sự Team'}
          </h2>
        </div>
        <Shield size={80} className="absolute -right-4 -bottom-4 text-white/5 -rotate-12" />
      </div>

      {/* THANH TÌM KIẾM & NÚT THÊM */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm thành viên..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold shadow-sm outline-none focus:ring-2 ring-indigo-500"
          />
        </div>
        {/* Cả Event Leader và Team Leader đều có quyền thêm người (Team Leader thêm vào team mình) */}
        <button className="bg-indigo-600 text-white px-6 py-4 rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 flex items-center gap-2">
          <Plus size={18}/> Thêm thành viên
        </button>
      </div>

      {/* RENDER DANH SÁCH NHÂN SỰ ĐÃ LỌC */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedMembers.map(member => (
          <div key={member.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center text-center relative group">
            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-3">
              <span className="text-xl font-black text-indigo-600">{member.name.charAt(0)}</span>
            </div>
            <h3 className="text-lg font-black text-slate-800">{member.name}</h3>
            <p className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest">{member.role}</p>
            
            {/* Nếu là EVENT_LEADER, hiển thị thêm tag tên Team để dễ phân biệt */}
            {currentRole === 'EVENT_LEADER' && (
              <span className="mt-2 text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded-md">
                {member.team}
              </span>
            )}
            
            <div className="w-full mt-4 p-3 bg-slate-50 rounded-xl space-y-2 text-xs font-medium text-slate-600">
              <div className="flex items-center gap-2"><Mail size={14} className="text-slate-400"/> {member.email}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourceManage;