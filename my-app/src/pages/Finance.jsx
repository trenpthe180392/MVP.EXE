import React, { useState } from 'react';
import { 
  Wallet, DollarSign, TrendingUp, TrendingDown, 
  PieChart, CheckCircle, Clock, Plus, ArrowRight 
} from 'lucide-react';

const Finance = ({ currentRole, currentUserTeam = 'Hậu Cần A' }) => {
  // Dữ liệu mẫu Ngân sách (Single Source of Truth)
  const [budgets, setBudgets] = useState([
    { id: 'FIN-01', category: 'Thuê Âm thanh Ánh sáng', team: 'Kỹ Thuật', plan: 50000000, actual: 48000000, status: 'Approved' },
    { id: 'FIN-02', category: 'Sân khấu & Backdrop', team: 'Kỹ Thuật', plan: 20000000, actual: 22000000, status: 'Approved' }, // Tiêu lố 2 củ
    { id: 'FIN-03', category: 'Teabreak & Nước uống', team: 'Hậu Cần A', plan: 15000000, actual: 12000000, status: 'Submitted' },
    { id: 'FIN-04', category: 'Xe di chuyển', team: 'Hậu Cần A', plan: 5000000, actual: 0, status: 'Draft' },
    { id: 'FIN-05', category: 'Quảng cáo Facebook', team: 'Media', plan: 10000000, actual: 10000000, status: 'Approved' },
  ]);

  // 1. LỌC DỮ LIỆU THEO QUYỀN
  const visibleBudgets = currentRole === 'EVENT_LEADER' 
    ? budgets 
    : budgets.filter(b => b.team === currentUserTeam);

  // 2. TÍNH TOÁN CÁC CHỈ SỐ (Áp dụng cho dữ liệu đang hiển thị)
  const totalPlan = visibleBudgets.reduce((sum, item) => sum + item.plan, 0);
  const totalActual = visibleBudgets.reduce((sum, item) => sum + item.actual, 0);
  const variance = totalPlan - totalActual; // Số tiền dư/âm
  const isOverBudget = variance < 0;

  // Hàm format tiền tệ VNĐ
  const formatVND = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  // Hàm xử lý Duyệt / Gửi báo cáo
  const handleAction = (id, currentStatus) => {
    setBudgets(prev => prev.map(item => {
      if (item.id === id) {
        // Team Lead gửi báo cáo (Draft -> Submitted)
        if (currentRole === 'TEAM_LEADER' && currentStatus === 'Draft') return { ...item, status: 'Submitted' };
        // Event Lead duyệt (Submitted -> Approved)
        if (currentRole === 'EVENT_LEADER' && currentStatus === 'Submitted') return { ...item, status: 'Approved' };
      }
      return item;
    }));
  };

  return (
    <div className="space-y-6 text-left pb-10">
      
      {/* HEADER TỰ ĐỘNG THAY ĐỔI */}
      <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl flex justify-between items-center relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-2 bg-indigo-500/20 w-fit px-3 py-1 rounded-full border border-indigo-500/30">
            <Wallet size={14} className="text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-200">
              {currentRole === 'EVENT_LEADER' ? 'Tài chính Tổng Sự Kiện' : `Tài chính: Team ${currentUserTeam}`}
            </span>
          </div>
          <h2 className="text-3xl font-black tracking-tighter italic uppercase">
            {currentRole === 'EVENT_LEADER' ? 'Báo Cáo Tổng Ngân Sách' : 'Quản Lý Ngân Sách Team'}
          </h2>
        </div>
        <PieChart size={80} className="absolute -right-4 -bottom-4 text-white/5 -rotate-12" />
      </div>

      {/* DASHBOARD THỐNG KÊ (PLAN VS ACTUAL) */}
      <div className="grid grid-cols-3 gap-4">
        {/* Dự toán (Budget Plan) */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-slate-50 text-slate-500 rounded-2xl"><DollarSign size={20}/></div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Dự toán (Plan)</p>
          </div>
          <p className="text-2xl font-black text-slate-800">{formatVND(totalPlan)}</p>
        </div>

        {/* Thực chi (Actual Budget) */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl"><Wallet size={20}/></div>
            <p className="text-xs font-black text-indigo-400 uppercase tracking-widest">Thực chi (Actual)</p>
          </div>
          <p className="text-2xl font-black text-indigo-600">{formatVND(totalActual)}</p>
        </div>

        {/* Chênh lệch (Variance) */}
        <div className={`p-6 rounded-3xl border shadow-sm ${isOverBudget ? 'bg-rose-50 border-rose-100' : 'bg-emerald-50 border-emerald-100'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-3 rounded-2xl ${isOverBudget ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
              {isOverBudget ? <TrendingDown size={20}/> : <TrendingUp size={20}/>}
            </div>
            <p className={`text-xs font-black uppercase tracking-widest ${isOverBudget ? 'text-rose-500' : 'text-emerald-500'}`}>
              {isOverBudget ? 'Vượt ngân sách' : 'Ngân sách còn lại'}
            </p>
          </div>
          <p className={`text-2xl font-black ${isOverBudget ? 'text-rose-600' : 'text-emerald-600'}`}>
            {formatVND(Math.abs(variance))}
          </p>
        </div>
      </div>

      {/* DANH SÁCH HẠNG MỤC TÀI CHÍNH */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-black text-slate-800">Chi tiết Hạng mục ({visibleBudgets.length})</h3>
          {currentRole === 'TEAM_LEADER' && (
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold text-xs shadow-lg shadow-indigo-200 flex items-center gap-2 hover:bg-indigo-700 transition-all">
              <Plus size={16}/> Thêm hạng mục
            </button>
          )}
        </div>

        <table className="w-full text-sm text-left">
          <thead className="bg-white text-slate-400 font-bold uppercase text-[10px] tracking-widest border-b border-slate-100">
            <tr>
              <th className="px-6 py-4">Hạng mục</th>
              {currentRole === 'EVENT_LEADER' && <th className="px-6 py-4">Phụ trách (Team)</th>}
              <th className="px-6 py-4">Dự toán (Plan)</th>
              <th className="px-6 py-4">Thực chi (Actual)</th>
              <th className="px-6 py-4">Chênh lệch</th>
              <th className="px-6 py-4">Trạng thái</th>
              <th className="px-6 py-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {visibleBudgets.map((item) => {
              const itemVariance = item.plan - item.actual;
              const itemOver = itemVariance < 0;

              return (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-800">{item.category}</td>
                  
                  {currentRole === 'EVENT_LEADER' && (
                    <td className="px-6 py-4 text-xs font-bold text-slate-500">{item.team}</td>
                  )}
                  
                  <td className="px-6 py-4 font-medium text-slate-600">{formatVND(item.plan)}</td>
                  <td className="px-6 py-4 font-black text-indigo-600">{formatVND(item.actual)}</td>
                  
                  <td className="px-6 py-4">
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${itemOver ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      {itemOver ? '-' : '+'}{formatVND(Math.abs(itemVariance))}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    {item.status === 'Draft' && <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-1 rounded-lg">Bản nháp</span>}
                    {item.status === 'Submitted' && <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-1 rounded-lg flex items-center gap-1 w-fit"><Clock size={12}/> Chờ duyệt</span>}
                    {item.status === 'Approved' && <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-1 rounded-lg flex items-center gap-1 w-fit"><CheckCircle size={12}/> Đã duyệt</span>}
                  </td>

                  <td className="px-6 py-4 text-right">
                    {/* Nút gửi báo cáo cho TL */}
                    {currentRole === 'TEAM_LEADER' && item.status === 'Draft' && (
                      <button onClick={() => handleAction(item.id, item.status)} className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-1 ml-auto">
                        Báo cáo Lead <ArrowRight size={14}/>
                      </button>
                    )}
                    
                    {/* Nút duyệt cho EL */}
                    {currentRole === 'EVENT_LEADER' && item.status === 'Submitted' && (
                      <button onClick={() => handleAction(item.id, item.status)} className="text-xs font-bold bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg hover:bg-emerald-600 hover:text-white transition-all flex items-center gap-1 ml-auto">
                        <CheckCircle size={14}/> Duyệt ngân sách
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Finance;