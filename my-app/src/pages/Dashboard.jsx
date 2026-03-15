import React from 'react';

const Dashboard = ({ events, onOpenCreate, currentRole }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Danh sách sự kiện</h2>
          <p className="text-slate-500 text-sm italic">Tổng cộng {events.length} sự kiện đang quản lý</p>
        </div>
        
        {currentRole === 'EVENT_LEADER' && (
          <button 
            onClick={onOpenCreate}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
          >
            + Tạo sự kiện mới
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* HIỂN THỊ TẤT CẢ TỪ PROPS (BAO GỒM CẢ MẪU VÀ MỚI TẠO) */}
        {events.map((ev) => (
          <div key={ev.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-400 transition-all relative overflow-hidden group cursor-pointer">
            {/* Thanh màu trạng thái */}
            <div className={`absolute top-0 left-0 right-0 h-1.5 ${
              ev.status === 'Running' ? 'bg-emerald-500' : 
              ev.status === 'Planting' ? 'bg-blue-500' : 'bg-slate-400'
            }`} />

            <div className="flex justify-between items-start mb-4">
              <span className={`text-[10px] font-black px-2 py-1 rounded-md uppercase ${
                ev.status === 'Running' ? 'bg-emerald-50 text-emerald-600' : 
                ev.status === 'Planting' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'
              }`}>
                {ev.status}
              </span>
              <span className="text-slate-400 text-[11px] font-bold uppercase tracking-tighter">{ev.pos}</span>
            </div>

            <h4 className="font-bold text-lg text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">{ev.name}</h4>
            <p className="text-slate-500 text-xs mb-4">Loại: {ev.type}</p>
            
            <div className="flex justify-between items-center pt-4 border-t border-slate-50 text-[11px] font-bold text-slate-400 uppercase">
              <span>BẮT ĐẦU: <span className="text-slate-600">{ev.start}</span></span>
              <span>KẾT THÚC: <span className="text-slate-600">{ev.end}</span></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;