import React, { useState } from 'react';
import { X, Plus, Users, UserPlus, Send, CheckCircle2, Circle } from 'lucide-react';

const TaskDetail = ({ task, onClose }) => {
  const [newMini, setNewMini] = useState("");
  const [selectedAssignee, setSelectedAssignee] = useState(task.assignedMembers[0]);

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white h-screen shadow-2xl flex flex-col text-left animate-in slide-in-from-right duration-300">
        
        <div className="p-8 border-b bg-slate-50">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-black bg-slate-800 text-white px-2 py-0.5 rounded uppercase">Quản lý Task Team</span>
              <h2 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase">{task.title}</h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white rounded-xl shadow-sm"><X size={20}/></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-10">
          {/* PHẦN QUAN TRỌNG: PHÂN RÃ CÔNG VIỆC (CHỈ LEAD MỚI THẤY) */}
          <section className="space-y-4">
            <h4 className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.2em] flex items-center gap-2">
              Phân rã công việc cho Member
            </h4>
            
            <div className="bg-indigo-50 p-4 rounded-3xl border border-indigo-100 space-y-3">
              <div className="flex gap-2">
                <input 
                  value={newMini} 
                  onChange={(e) => setNewMini(e.target.value)}
                  placeholder="Nhập đầu việc nhỏ..." 
                  className="flex-1 bg-white border-none rounded-xl px-4 py-2 text-sm font-bold"
                />
                <select 
                  value={selectedAssignee}
                  onChange={(e) => setSelectedAssignee(e.target.value)}
                  className="bg-white border-none rounded-xl px-2 text-xs font-black text-indigo-600"
                >
                  {task.assignedMembers.map(m => <option key={m} value={m}>@{m}</option>)}
                </select>
                <button className="bg-indigo-600 text-white p-2 rounded-xl shadow-lg shadow-indigo-200"><Plus size={20}/></button>
              </div>
            </div>

            <div className="space-y-2">
              {task.miniTasks.map(m => (
                <div key={m.id} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:shadow-sm">
                  <div className="flex items-center gap-3">
                    {m.done ? <CheckCircle2 className="text-emerald-500" size={20}/> : <Circle className="text-slate-200" size={20}/>}
                    <span className={`text-sm font-bold ${m.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{m.text}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-slate-400 uppercase">Assigned to</span>
                    <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg">@{m.assignee}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CÁC THÔNG TIN KHÁC (Description, Files...) TƯƠNG TỰ NHƯ TRƯỚC */}
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;