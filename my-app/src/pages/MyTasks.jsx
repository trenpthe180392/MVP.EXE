import React, { useState } from 'react';
import { Target, ListChecks, Info, Clock, Users, Flag, Layout } from 'lucide-react';
import TaskDetail from '../components/TaskDetail';
import TaskTeamDetail from '../components/TaskTeamDetail';

const MyTasks = ({ currentUser, currentRole }) => {
  const [selectedTask, setSelectedTask] = useState(null);
  const isManagement = currentRole === 'EVENT_LEADER' || currentRole === 'TEAM_LEADER';

  const [tasks] = useState([
    { 
      id: 'TASK-101', 
      eventName: 'Music Festival 2026',
      title: 'Chuẩn bị khu vực Sảnh đón khách', 
      description: 'Lắp đặt 50 ghế banquet theo sơ đồ A, trải thảm đỏ cổng chính, đặt 4 standee chỉ dẫn.',
      team: 'Team Hậu Cần A',
      createdBy: 'Trần Việt (Admin)',
      assignedMembers: ['Hoàng Minh', 'Thu Thủy'], 
      deadline: '10/06 - 14:00',
      priority: 'High',
      status: 'In Process',
      files: ['Sơ-đồ-sảnh.pdf'],
      miniTasks: [
        { id: 1, text: 'Sắp xếp 50 ghế banquet', assignee: 'Hoàng Minh', done: true },
        { id: 2, text: 'Trải thảm đỏ cổng', assignee: 'Hoàng Minh', done: false },
        { id: 3, text: 'Kiểm tra vệ sinh', assignee: 'Thu Thủy', done: false },
      ]
    }
  ]);

  return (
    <div className="space-y-6 text-left pb-10">
      <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl flex justify-between items-center relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-2 bg-indigo-500/20 w-fit px-3 py-1 rounded-full border border-indigo-500/30">
            <Layout size={14} className="text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-200">{currentRole}</span>
          </div>
          <h2 className="text-3xl font-black tracking-tighter italic uppercase">{isManagement ? "Team Manage" : "Task details team"}</h2>
          <p className="text-slate-400 text-sm font-bold">Quản lý & Cập nhật tiến độ sự kiện</p>
        </div>
        <Flag size={80} className="absolute -right-4 -bottom-4 text-white/5 -rotate-12" />
      </div>

      <div className="grid gap-4">
        {tasks.map(task => {
          const isAssigned = task.assignedMembers.includes(currentUser);
          if (!isManagement && !isAssigned) return null;

          return (
            <div key={task.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 flex justify-between items-center group hover:border-indigo-500 transition-all shadow-sm">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                   <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase">{task.id}</span>
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{task.eventName}</span>
                </div>
                <h3 onClick={() => setSelectedTask(task)} className="text-xl font-black text-slate-800 tracking-tight group-hover:text-indigo-600 cursor-pointer transition-colors">
                    {task.title}
                </h3>
                <div className="flex items-center gap-4 text-[11px] font-bold text-slate-400">
                  <span className="flex items-center gap-1 text-rose-500"><Clock size={14}/> {task.deadline}</span>
                  <span className="flex items-center gap-1"><Users size={14}/> {task.assignedMembers.length} Assignees</span>
                </div>
              </div>
              
              <button 
                onClick={() => setSelectedTask(task)}
                className={`p-4 rounded-2xl transition-all shadow-md ${isManagement ? 'bg-slate-50 text-indigo-600' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
              >
                {isManagement ? <Info size={24} /> : <ListChecks size={24} />}
              </button>
            </div>
          );
        })}
      </div>

      {/* Logic điều hướng Modal dựa trên Role */}
      {selectedTask && (
        isManagement ? (
          <TaskDetail 
            task={selectedTask} 
            onClose={() => setSelectedTask(null)} 
            currentUser={currentUser} 
            currentRole={currentRole}
          />
        ) : (
          <TaskTeamDetail 
            task={selectedTask} 
            onClose={() => setSelectedTask(null)} 
            currentUser={currentUser}
          />
        )
      )}
    </div>
  );
};

export default MyTasks;