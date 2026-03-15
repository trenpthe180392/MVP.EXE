import React, { useState } from 'react';
import { Clock, User, Music, Monitor, MapPin, ChevronRight } from 'lucide-react';

const RunOfShow = () => {
  const [timeline] = useState([
    { id: 1, time: '18:00 - 18:30', task: 'Đón khách & Check-in', PIC: 'Team Đối ngoại', note: 'Nhạc nền nhẹ nhàng, đèn vàng ấm', location: 'Sảnh chính' },
    { id: 2, time: '18:30 - 18:45', task: 'Khai mạc & Clip Opening', PIC: 'Kỹ thuật', note: 'Tắt đèn sảnh, bật spotlight sân khấu', location: 'Sân khấu' },
    { id: 3, time: '18:45 - 19:15', task: 'Phát biểu của Ban lãnh đạo', PIC: 'MC & Leader', note: 'Chuẩn bị 2 mic không dây', location: 'Sân khấu' },
    { id: 4, time: '19:15 - 20:00', task: 'Tiệc tối & Nhạc Acoustic', PIC: 'Ban Hậu cần', note: 'Phục vụ món khai vị đầu tiên', location: 'Toàn hội trường' },
    { id: 5, time: '20:00 - 21:00', task: 'Vinh danh & Trao giải', PIC: 'Team Nhân sự', note: 'Chuẩn bị cúp và hoa cánh gà trái', location: 'Sân khấu' },
  ]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-700">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Run of Show</h2>
          <p className="text-slate-500 text-sm">Kịch bản điều phối thời gian thực</p>
        </div>
        <div className="flex gap-2">
          <span className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100">
            <Clock size={14} /> 15/03/2026
          </span>
          <span className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 bg-rose-50 text-rose-600 rounded-lg border border-rose-100">
            LIVE: 18:42
          </span>
        </div>
      </div>

      {/* Timeline Layout */}
      <div className="relative">
        {/* Đường kẻ dọc nối các mốc thời gian */}
        <div className="absolute left-[135px] top-4 bottom-4 w-0.5 bg-slate-200 hidden md:block" />

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <div key={item.id} className="relative flex flex-col md:flex-row gap-4 md:gap-12 group">
              
              {/* Cột thời gian */}
              <div className="md:w-32 flex-shrink-0 pt-1">
                <span className="text-sm font-black text-slate-400 group-hover:text-indigo-600 transition-colors uppercase italic">
                  {item.time}
                </span>
              </div>

              {/* Điểm mốc (Bullet point) */}
              <div className="absolute left-[131px] top-2 w-2.5 h-2.5 rounded-full bg-slate-300 border-2 border-white group-hover:bg-indigo-600 group-hover:scale-150 transition-all hidden md:block z-10" />

              {/* Nội dung Task */}
              <div className="flex-1 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group-hover:shadow-md group-hover:border-indigo-200 transition-all">
                <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-lg font-bold text-slate-800">{item.task}</h4>
                      <ChevronRight size={16} className="text-slate-300" />
                      <span className="text-[10px] font-black bg-slate-100 px-2 py-0.5 rounded text-slate-500 uppercase tracking-tighter">
                        {item.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-500 text-xs">
                      <span className="flex items-center gap-1">
                        <User size={14} className="text-indigo-500" /> {item.PIC}
                      </span>
                      <span className="flex items-center gap-1 italic">
                        <Monitor size={14} className="text-amber-500" /> {item.note}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                      <Music size={18} />
                    </button>
                    <button className="px-4 py-1.5 bg-slate-800 text-white text-[10px] font-black rounded-lg uppercase hover:bg-indigo-600 transition-colors">
                      Done
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RunOfShow;