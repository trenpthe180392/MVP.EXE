import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, UserPlus, Filter, MessageSquare, ShieldCheck } from 'lucide-react';

const IssueTracking = ({ currentRole, currentUser }) => {
  // Giả định danh sách nhân sự để Team Lead chọn
  const STAFF_MEMBERS = ['Hoàng Minh', 'Thu Thủy', 'Quốc Bảo', 'Lê Nam'];

  const [issues, setIssues] = useState([
    { id: 1, title: 'Loa cánh gà bị rè', priority: 'High', status: 'In Progress', assignee: 'Hoàng Minh', desc: 'Cần kiểm tra jack cắm.' },
    { id: 2, title: 'Thiếu ghế sảnh B', priority: 'Critical', status: 'Open', assignee: null, desc: 'Cần thêm 50 ghế.' },
    { id: 3, title: 'Wifi báo chí lỗi', priority: 'High', status: 'In Progress', assignee: 'Thu Thủy', desc: 'Reset router tầng 2.' },
  ]);

  const isLeader = currentRole === 'EVENT_LEADER' || currentRole === 'TEAM_LEADER';

  // Hàm giao việc (Chỉ dành cho Lead)
  const assignTask = (id, name) => {
    setIssues(issues.map(i => i.id === id ? { ...i, assignee: name, status: 'In Progress' } : i));
  };

  // Hàm hoàn thành (Hoàng Minh chỉ được hoàn thành việc của Minh)
  const resolveTask = (id) => {
    setIssues(issues.map(i => i.id === id ? { ...i, status: 'Resolved' } : i));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* 1. Header phân hóa vai trò */}
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isLeader ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
            {isLeader ? <ShieldCheck size={28} /> : <div className="font-black text-xl">HM</div>}
          </div>
          <div className="text-left">
            <h2 className="text-lg font-black text-slate-800 uppercase tracking-tight">
              {isLeader ? "Bảng điều phối sự cố" : "Công việc của tôi"}
            </h2>
            <p className="text-xs font-bold text-slate-400">
              {isLeader ? `Chào Leader, bạn đang quản lý ${STAFF_MEMBERS.length} nhân sự` : `Chào Hoàng Minh, hãy hoàn thành các task được giao`}
            </p>
          </div>
        </div>
        
        {!isLeader && (
          <div className="flex gap-2">
            <span className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase border border-emerald-100">Đang trực tuyến</span>
          </div>
        )}
      </div>

      {/* 2. Danh sách Issue */}
      <div className="grid gap-4">
        {issues.map((issue) => {
          // Kiểm tra xem issue này có phải của Hoàng Minh không
          const isAssignedToMe = issue.assignee === currentUser;
          const isResolved = issue.status === 'Resolved';

          // Nếu là Member (Hoàng Minh), chỉ hiện việc của mình hoặc việc chưa ai nhận (để xin nhận)
          if (!isLeader && issue.assignee !== null && !isAssignedToMe) return null;

          return (
            <div key={issue.id} className={`bg-white p-5 rounded-3xl border-2 transition-all ${isAssignedToMe ? 'border-indigo-500 shadow-lg shadow-indigo-50' : 'border-slate-100'}`}>
              <div className="flex flex-col lg:flex-row justify-between gap-6">
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-lg uppercase ${issue.priority === 'Critical' ? 'bg-rose-100 text-rose-600' : 'bg-blue-100 text-blue-600'}`}>
                      {issue.priority}
                    </span>
                    <h3 className="font-bold text-slate-800">{issue.title}</h3>
                  </div>
                  <p className="text-sm text-slate-500 mb-4">{issue.desc}</p>
                  
                  <div className="flex items-center gap-4 text-[11px] font-bold">
                    <span className="flex items-center gap-1 text-slate-400 italic">
                      <UserPlus size={14} /> Phụ trách: {issue.assignee || "Đang trống"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center min-w-[200px] gap-2">
                  {isResolved ? (
                    <div className="flex items-center justify-center gap-2 text-emerald-500 font-black text-xs uppercase">
                      <CheckCircle2 size={18} /> Đã xong
                    </div>
                  ) : (
                    <>
                      {/* LOGIC CHO TEAM LEAD: Giao việc */}
                      {isLeader && (
                        <select 
                          onChange={(e) => assignTask(issue.id, e.target.value)}
                          className="w-full p-3 bg-slate-50 border-none rounded-2xl text-xs font-bold focus:ring-2 ring-indigo-500 outline-none appearance-none cursor-pointer"
                        >
                          <option value="">{issue.assignee ? "Đổi người phụ trách" : "Giao việc cho..."}</option>
                          {STAFF_MEMBERS.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                      )}

                      {/* LOGIC CHO HOÀNG MINH: Chỉ bấm được nếu là việc của mình */}
                      {isAssignedToMe ? (
                        <button 
                          onClick={() => resolveTask(issue.id)}
                          className="w-full py-3 bg-emerald-600 text-white rounded-2xl text-xs font-black uppercase hover:bg-emerald-700 shadow-lg shadow-emerald-100"
                        >
                          Xác nhận hoàn thành
                        </button>
                      ) : !isLeader && !issue.assignee && (
                        <button 
                          onClick={() => assignTask(issue.id, currentUser)}
                          className="w-full py-3 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase"
                        >
                          Tôi sẽ xử lý việc này
                        </button>
                      )}
                    </>
                  )}
                  <button className="text-slate-400 hover:text-indigo-600 text-[10px] font-black uppercase flex items-center justify-center gap-2 py-2">
                    <MessageSquare size={14} /> Thảo luận nhóm
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default IssueTracking;