import React from 'react';
import {
    LayoutDashboard, Calendar, Wallet, CheckCircle,
    AlertCircle, Package, Users, CheckCircle2, LogOut
} from 'lucide-react';

const Sidebar = ({ currentRole, activeTab, setActiveTab }) => {
    // 1. Mảng cấu hình Menu của bạn (Đã mở quyền TEAM_LEADER cho nút 'resource')
    const menuConfig = [
        { id: 'dashboard', label: 'Global Dashboard', icon: <LayoutDashboard size={20} />, roles: ['EVENT_LEADER'] },

        // 👇 Đã tách riêng rẽ 2 màn hình quản lý Event/Team
        { id: 'event_detail', label: 'Master Plan', icon: <Calendar size={20} />, roles: ['EVENT_LEADER'] }, // Chỉ Event Leader
        { id: 'team_dashboard', label: 'Team Home', icon: <Calendar size={20} />, roles: ['TEAM_LEADER'] }, // Chỉ Team Leader

        { id: 'finance', label: 'Finance', icon: <Wallet size={20} />, roles: ['EVENT_LEADER', 'TEAM_LEADER'] },
        { id: 'run_of_show', label: 'Run of Show', icon: <CheckCircle size={20} />, roles: ['EVENT_LEADER', 'TEAM_LEADER', 'MEMBER'] },
        { id: 'issue', label: 'Issue Tracking', icon: <AlertCircle size={20} />, roles: ['EVENT_LEADER', 'TEAM_LEADER', 'MEMBER'] },
        { id: 'orders', label: 'Vật tư & Đơn hàng', icon: <Package size={20} />, roles: ['EVENT_LEADER', 'TEAM_LEADER', 'MEMBER'] },
        { id: 'resource', label: 'Nhân sự', icon: <Users size={20} />, roles: ['EVENT_LEADER', 'TEAM_LEADER'] },
        { id: 'my_tasks', label: 'My Tasks', icon: <CheckCircle2 size={20} />, roles: ['MEMBER', 'TEAM_LEADER'] },
    ];

    // 2. Lọc menu dựa trên quyền (Role) hiện tại
    const authorizedMenu = menuConfig.filter(item => item.roles.includes(currentRole));

    return (
        <div className="w-64 bg-slate-900 h-screen text-slate-300 p-4 flex flex-col shadow-2xl z-50">
            {/* Logo / Header của Sidebar */}
            <div className="p-4 mb-6 border-b border-white/10 pb-6">
                <h1 className="text-2xl font-black text-white italic tracking-tighter">EVENT<span className="text-indigo-500">PRO</span></h1>
                <div className="mt-2 flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{currentRole.replace('_', ' ')}</p>
                </div>
            </div>

            {/* Danh sách Menu */}
            <nav className="flex-1 space-y-1.5 overflow-y-auto pr-2 custom-scrollbar">
                {authorizedMenu.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all ${activeTab === item.id
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 translate-x-1'
                                : 'text-slate-400 hover:bg-white/5 hover:text-white'
                            }`}
                    >
                        <div className={`${activeTab === item.id ? 'text-white' : 'text-slate-500'}`}>
                            {item.icon}
                        </div>
                        <span className="text-sm">{item.label}</span>
                    </button>
                ))}
            </nav>

            {/* Nút Đăng xuất ở cuối */}
            <div className="pt-4 border-t border-white/10 mt-auto">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-rose-400 hover:bg-rose-500/10 hover:text-rose-500 transition-all">
                    <LogOut size={20} />
                    <span className="text-sm">Đăng xuất</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;