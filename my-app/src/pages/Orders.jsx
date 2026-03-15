import React, { useState } from 'react';
import { Package, Plus, Search, CheckCircle, XCircle, Clock } from 'lucide-react';

const Orders = ({ currentRole, currentUser = 'Hoàng Minh', currentUserTeam = 'Hậu Cần A' }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Dữ liệu mẫu (Single Source of Truth) của TOÀN BỘ đơn hàng
  const [allOrders, setAllOrders] = useState([
    { id: 'ORD-01', item: 'Thuê 50 ghế Banquet', requester: 'Hoàng Minh', team: 'Hậu Cần A', amount: '2,500,000đ', status: 'Pending_TeamLead' },
    { id: 'ORD-02', item: 'Mua nước suối (10 thùng)', requester: 'Thu Thủy', team: 'Hậu Cần A', amount: '800,000đ', status: 'Pending_EventLead' },
    { id: 'ORD-03', item: 'Thuê 2 bộ đàm', requester: 'Trần Việt', team: 'Kỹ Thuật', amount: '400,000đ', status: 'Approved' },
    { id: 'ORD-04', item: 'In Backdrop', requester: 'Lê Nam', team: 'Media', amount: '3,200,000đ', status: 'Rejected' },
  ]);

  // 🔴 LOGIC LỌC DỮ LIỆU CỐT LÕI DỰA VÀO ROLE 🔴
  const getVisibleOrders = () => {
    switch (currentRole) {
      case 'EVENT_LEADER':
        // Event Leader: Thấy toàn bộ đơn hàng của sự kiện
        return allOrders;
      case 'TEAM_LEADER':
        // Team Leader: Chỉ thấy đơn hàng của những người trong Team mình
        return allOrders.filter(order => order.team === currentUserTeam);
      case 'MEMBER':
        // Member: Chỉ thấy đơn hàng do CHÍNH MÌNH tạo ra
        return allOrders.filter(order => order.requester === currentUser);
      default:
        return [];
    }
  };

  const visibleOrders = getVisibleOrders().filter(order => 
    order.item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Hàm xử lý duyệt đơn (Dành cho Leader)
  const handleApprove = (orderId, currentStatus) => {
    setAllOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        // Nếu Team Lead duyệt -> Chuyển lên Event Lead. Nếu Event Lead duyệt -> Approved
        const newStatus = currentRole === 'TEAM_LEADER' ? 'Pending_EventLead' : 'Approved';
        return { ...order, status: newStatus };
      }
      return order;
    }));
  };

  // Hàm render Badge Trạng thái
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'Pending_TeamLead': return <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full flex items-center gap-1 w-fit"><Clock size={12}/> Chờ Team Lead duyệt</span>;
      case 'Pending_EventLead': return <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full flex items-center gap-1 w-fit"><Clock size={12}/> Chờ Event Lead duyệt</span>;
      case 'Approved': return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full flex items-center gap-1 w-fit"><CheckCircle size={12}/> Đã duyệt cấp tiền</span>;
      case 'Rejected': return <span className="px-3 py-1 bg-rose-100 text-rose-700 text-xs font-bold rounded-full flex items-center gap-1 w-fit"><XCircle size={12}/> Đã từ chối</span>;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 text-left pb-10">
      {/* HEADER TỰ ĐỘNG THAY ĐỔI THEO ROLE */}
      <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl flex justify-between items-center relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-2 bg-indigo-500/20 w-fit px-3 py-1 rounded-full border border-indigo-500/30">
            <Package size={14} className="text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-200">
              {currentRole === 'EVENT_LEADER' ? 'Toàn sự kiện' : currentRole === 'TEAM_LEADER' ? `Team: ${currentUserTeam}` : 'Cá nhân'}
            </span>
          </div>
          <h2 className="text-3xl font-black tracking-tighter italic">VẬT TƯ & ĐƠN HÀNG</h2>
        </div>
      </div>

      {/* THANH TÌM KIẾM & NÚT TẠO YÊU CẦU */}
      <div className="flex gap-4 items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm vật tư..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold shadow-sm outline-none focus:ring-2 ring-indigo-500"
          />
        </div>
        {/* Chỉ MEMBER và TEAM LEADER mới hay tạo yêu cầu mua sắm */}
        {currentRole !== 'EVENT_LEADER' && (
          <button className="bg-indigo-600 text-white px-6 py-4 rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 flex items-center gap-2 hover:bg-indigo-700 transition-all">
            <Plus size={18}/> Tạo yêu cầu mua
          </button>
        )}
      </div>

      {/* DANH SÁCH ĐƠN HÀNG */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-widest">
            <tr>
              <th className="px-6 py-4">Mã Đơn</th>
              <th className="px-6 py-4">Vật tư cần mua</th>
              <th className="px-6 py-4">Người yêu cầu</th>
              <th className="px-6 py-4">Dự toán</th>
              <th className="px-6 py-4">Trạng thái</th>
              {/* Cột thao tác chỉ hiện cho Leader */}
              {currentRole !== 'MEMBER' && <th className="px-6 py-4 text-right">Thao tác</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleOrders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-800">{order.id}</td>
                <td className="px-6 py-4 font-medium">{order.item}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800">{order.requester}</span>
                    {currentRole === 'EVENT_LEADER' && <span className="text-[10px] text-slate-500">{order.team}</span>}
                  </div>
                </td>
                <td className="px-6 py-4 font-black text-indigo-600">{order.amount}</td>
                <td className="px-6 py-4">{renderStatusBadge(order.status)}</td>
                
                {/* NÚT DUYỆT (Chỉ hiện khi đúng Role và đúng Trạng thái) */}
                {currentRole !== 'MEMBER' && (
                  <td className="px-6 py-4 text-right">
                    {/* Team Leader thấy nút duyệt khi đơn đang chờ Team Lead */}
                    {currentRole === 'TEAM_LEADER' && order.status === 'Pending_TeamLead' && (
                      <button onClick={() => handleApprove(order.id, order.status)} className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-600 hover:text-white transition-all">
                        Duyệt lên Event Lead
                      </button>
                    )}
                    {/* Event Leader thấy nút duyệt khi đơn đang chờ Event Lead */}
                    {currentRole === 'EVENT_LEADER' && order.status === 'Pending_EventLead' && (
                      <button onClick={() => handleApprove(order.id, order.status)} className="text-xs font-bold bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg hover:bg-emerald-600 hover:text-white transition-all">
                        Duyệt Cấp Tiền
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
            {visibleOrders.length === 0 && (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-slate-400 font-medium">Không có đơn hàng nào để hiển thị.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;