import React from 'react';
import { 
  Calendar, MapPin, Layers, Users, 
  ArrowUpRight, Landmark, MoreHorizontal 
} from 'lucide-react';

const Dashboard = ({ events, onOpenCreate, currentRole, onSelectEvent }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-700 pb-10">
      
      {/* HEADER: TITLE & ACTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight italic uppercase">
            Event <span className="text-indigo-600">Portfolio</span>
          </h2>
          <p className="text-slate-500 text-sm font-medium">
            Hệ thống đang quản lý <span className="text-indigo-600 font-bold">{events.length} chiến dịch</span> vận hành
          </p>
        </div>
        
        {currentRole === 'EVENT_LEADER' && (
          <button 
            onClick={onOpenCreate}
            className="group bg-slate-900 text-white px-6 py-3.5 rounded-2xl font-black shadow-xl shadow-slate-200 hover:bg-indigo-600 transition-all flex items-center gap-3 active:scale-95"
          >
            <div className="bg-white/20 p-1 rounded-lg group-hover:rotate-90 transition-transform">
              <ArrowUpRight size={18} />
            </div>
            KHỞI TẠO CHIẾN DỊCH MỚI
          </button>
        )}
      </div>

      {/* GRID LIST EVENTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((ev) => {
          // Logic tính toán hiển thị linh hoạt cho cả dữ liệu cũ và dữ liệu mới từ CreateEvent
          const eventName = ev.basic?.name || ev.name;
          const eventLocation = ev.basic?.location || ev.pos || 'Chưa xác định';
          const taskCount = ev.tasks?.length || 0;
          const teamCount = ev.teams?.length || 0;
          const startDate = ev.basic?.date || ev.start || 'TBD';
          
          return (
            <div 
              key={ev.id} 
              onClick={() => onSelectEvent && onSelectEvent(ev)}
              className="bg-white p-7 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-indigo-100/50 transition-all relative overflow-hidden group cursor-pointer border-b-4 hover:-translate-y-2"
              style={{ borderBottomColor: ev.status === 'Running' ? '#10b981' : ev.status === 'Planning' || ev.status === 'Planting' ? '#6366f1' : '#94a3b8' }}
            >
              {/* TAG & STATUS */}
              <div className="flex justify-between items-start mb-6">
                <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                  ev.status === 'Running' ? 'bg-emerald-50 text-emerald-600' : 
                  (ev.status === 'Planning' || ev.status === 'Planting') ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-500'
                }`}>
                  {ev.status}
                </div>
                <button className="text-slate-300 hover:text-slate-600 transition-colors">
                  <MoreHorizontal size={20}/>
                </button>
              </div>

              {/* EVENT MAIN INFO */}
              <div className="space-y-1 mb-6">
                <h4 className="font-black text-xl text-slate-800 group-hover:text-indigo-600 transition-colors leading-tight uppercase italic truncate">
                  {eventName}
                </h4>
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin size={14} />
                  <span className="text-xs font-bold truncate">{eventLocation}</span>
                </div>
              </div>

              {/* QUICK STATS BOX */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <Layers size={12}/>
                    <span className="text-[9px] font-black uppercase">Hạng mục</span>
                  </div>
                  <p className="text-sm font-black text-slate-700">{taskCount} Task lớn</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                    <Landmark size={12}/>
                    <span className="text-[9px] font-black uppercase">Ngân sách</span>
                  </div>
                  <p className="text-sm font-black text-slate-700">~120M</p>
                </div>
              </div>
              
              {/* PROGRESS BAR */}
              <div className="space-y-2 mb-6">
                 <div className="flex justify-between text-[10px] font-black uppercase">
                    <span className="text-slate-400">Tiến độ tổng thể</span>
                    <span className="text-indigo-600">{ev.status === 'Running' ? '65%' : '0%'}</span>
                 </div>
                 <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ease-out ${ev.status === 'Running' ? 'bg-emerald-500 w-[65%]' : 'bg-indigo-600 w-[5%]'}`} 
                    />
                 </div>
              </div>

              {/* FOOTER: TEAMS & DATE */}
              <div className="flex justify-between items-center pt-5 border-t border-slate-100">
                 <div className="flex -space-x-2">
                    {[1, 2].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-black text-slate-500 uppercase">
                         {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-600 flex items-center justify-center text-[10px] font-black text-white">
                      +{teamCount}
                    </div>
                 </div>
                 <div className="text-right">
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">Kick-off Date</p>
                    <p className="text-xs font-black text-slate-600 uppercase italic">{startDate}</p>
                 </div>
              </div>
            </div>
          );
        })}

        {/* EMPTY STATE */}
        {events.length === 0 && (
          <div className="col-span-full py-24 bg-white rounded-[3rem] border-4 border-dashed border-slate-100 text-center space-y-6">
             <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto shadow-inner text-slate-300">
                <Calendar size={40} />
             </div>
             <div className="space-y-1">
                <p className="text-slate-800 font-black text-xl italic uppercase tracking-widest">Portfolio Trống</p>
                <p className="text-slate-400 font-medium">Bạn chưa khởi tạo bất kỳ chiến dịch vận hành nào.</p>
             </div>
             <button 
               onClick={onOpenCreate} 
               className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-xs shadow-lg shadow-indigo-100 hover:scale-105 transition-transform"
             >
               TẠO NGAY BÂY GIỜ
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;