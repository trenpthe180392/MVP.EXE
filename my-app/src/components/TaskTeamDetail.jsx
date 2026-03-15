import React, { useState } from 'react';
import { X, Clock, Users, FileText, Paperclip, Send, CheckCircle2, Circle, Layout } from 'lucide-react';

const TaskTeamDetail = ({ task, onClose, currentUser }) => {
  const [status, setStatus] = useState(task?.status || "Pending");
  const [note, setNote] = useState("");

  if (!task) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl bg-white h-screen shadow-2xl flex flex-col text-left animate-in slide-in-from-right duration-300">
        
        {/* HEADER: Thông tin chung */}
        <div className="p-6 border-b bg-indigo-600 text-white">
          <div className="flex justify-between items-start mb-4">
            <div className="space-y-1">
              <span className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded uppercase tracking-wider">Assigned Task</span>
              <h2 className="text-2xl font-black tracking-tight">{task.title}</h2>
              <p className="text-xs font-bold opacity-80 uppercase italic">Event: {task.eventName}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all"><X size={20}/></button>
          </div>
          
          <div className="flex gap-4 py-3 border-t border-white/10 mt-2">
            <div><p className="text-[9px] font-black opacity-60 uppercase">Deadline</p><p className="text-xs font-bold text-rose-200">{task.deadline}</p></div>
            <div><p className="text-[9px] font-black opacity-60 uppercase">Priority</p><p className="text-xs font-bold">{task.priority}</p></div>
            <div><p className="text-[9px] font-black opacity-60 uppercase">Lead by</p><p className="text-xs font-bold">{task.createdBy}</p></div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* MÔ TẢ TỔNG QUÁT */}
          <section className="space-y-2">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><FileText size={14}/> Mô tả từ Team Lead</h4>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-sm text-slate-600 font-medium italic">
              {task.description}
            </div>
          </section>

          {/* DANH SÁCH VIỆC ĐƯỢC PHÂN CÔNG (Member chỉ nhận, không tạo) */}
          <section className="space-y-4">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex justify-between">
              Checklist công việc được giao
              <span className="text-indigo-600">Phân rã bởi Lead</span>
            </h4>
            <div className="space-y-2">
              {task.miniTasks.map(m => {
                const isMine = m.assignee === currentUser;
                return (
                  <div key={m.id} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${isMine ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-50/50 border-transparent opacity-60'}`}>
                    <div className="flex items-center gap-3">
                      <button disabled={!isMine} className={!isMine ? "cursor-not-allowed" : ""}>
                        {m.done ? <CheckCircle2 className="text-emerald-500" size={20}/> : <Circle className={isMine ? "text-slate-300" : "text-slate-100"} size={20}/>}
                      </button>
                      <span className={`text-sm font-bold ${m.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{m.text}</span>
                    </div>
                    <span className={`text-[9px] font-black px-2 py-1 rounded-lg uppercase ${isMine ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'}`}>@{m.assignee}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* FILE TÀI LIỆU */}
          <section className="space-y-2">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Paperclip size={14}/> Tài liệu đính kèm</h4>
            <div className="flex flex-wrap gap-2">
               {task.files?.map((f, i) => (
                 <div key={i} className="px-3 py-2 bg-slate-50 border rounded-xl text-[11px] font-bold text-slate-500">{f}</div>
               ))}
            </div>
          </section>
        </div>

        {/* BÁO CÁO TIẾN ĐỘ */}
        <div className="p-6 border-t bg-white">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest text-center">Cập nhật tiến độ thực hiện</p>
          <div className="flex gap-2">
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="bg-slate-100 border-none rounded-xl px-3 text-[11px] font-black text-slate-600 outline-none">
              <option value="Pending">🕒 Pending</option>
              <option value="In Process">⚡ In Process</option>
              <option value="Done">✅ Done</option>
            </select>
            <div className="relative flex-1">
              <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Báo cáo nhanh cho Lead..." className="w-full bg-slate-100 border-none rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 ring-indigo-500" />
              <button className="absolute right-2 top-2 p-1.5 bg-indigo-600 text-white rounded-lg"><Send size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskTeamDetail;