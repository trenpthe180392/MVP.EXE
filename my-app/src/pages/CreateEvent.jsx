import React, { useState } from 'react';
import {
  Sparkles, Users, ChevronRight, Plus, Trash2, BrainCircuit,
  CheckCircle2, ArrowRight, UserPlus, Wand2, Landmark,
  AlertTriangle, Calendar, MapPin, Target, Briefcase
} from 'lucide-react';

const CreateEvent = ({ onCreateSuccess }) => {
  const [step, setStep] = useState(1);
  const [loadingAI, setLoadingAI] = useState(false);

  const [formData, setFormData] = useState({
    // 1. Thông tin chiến lược
    basic: { name: '', type: 'Corporate', date: '', location: '', goal: '' },
    // 2. Kế hoạch công việc (Master Plan)
    tasks: [],
    // 3. Cơ cấu nhân sự (HR Structure)
    teams: [],
    // 4. Tài chính & Rủi ro (Finance & Risks)
    budget: { total: 0, currency: 'VND', items: [] },
    risks: []
  });

  // --- AI GENERATOR: CHẠY TOÀN BỘ QUY TRÌNH ---
  const handleFullAiProcess = () => {
    if (!formData.basic.name) return alert("Chuyên viên cần ít nhất một cái Tên sự kiện để bắt đầu!");
    setLoadingAI(true);

    setTimeout(() => {
      const aiResponse = {
        tasks: [
          { id: 1, task: "Khảo sát mặt bằng & Layout 2D", team: "Hậu cần", startDay: 1, duration: 3 },
          { id: 2, task: "Thiết kế Key Visual & POSM", team: "Creative", startDay: 2, duration: 5 },
          { id: 3, task: "Xin giấy phép tổ chức", team: "Đối ngoại", startDay: 1, duration: 10 }
        ],
        teams: [
          { id: 't1', name: 'Ban Hậu cần', leader: 'Gợi ý: Trưởng phòng HC', memberCount: 5 },
          { id: 't2', name: 'Ban Creative', leader: 'Gợi ý: Art Director', memberCount: 3 }
        ],
        risks: [
          { id: 'r1', issue: "Trễ tiến độ thi công", solution: "Dự phòng 1 ngày setup" },
          { id: 'r2', issue: "Thời tiết xấu (ngoài trời)", solution: "Chuẩn bị nhà bạt/phương án indoor" }
        ]
      };
      setFormData(prev => ({
        ...prev,
        tasks: aiResponse.tasks,
        teams: aiResponse.teams,
        risks: aiResponse.risks
      }));
      setLoadingAI(false);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-24 animate-in fade-in duration-700">

      {/* HEADER: Chế độ chuyên viên */}
      <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Briefcase className="text-indigo-400" size={20} />
            <span className="text-xs font-black uppercase tracking-[0.3em] text-indigo-300">Event Executive Workspace</span>
          </div>
          <h1 className="text-3xl font-black italic">KHỞI TẠO CHIẾN DỊCH <span className="text-indigo-400">PRO</span></h1>
        </div>
        <button
          onClick={handleFullAiProcess}
          disabled={loadingAI}
          className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black flex items-center gap-3 hover:bg-indigo-400 hover:text-white transition-all shadow-lg active:scale-95 disabled:opacity-50"
        >
          {loadingAI ? "ĐANG LẬP KẾ HOẠCH..." : "AI DỰ THẢO TOÀN BỘ ✨"}
        </button>
      </div>

      {/* NAVIGATION STEPS */}
      <div className="flex justify-between px-10 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -z-10" />
        {[1, 2, 3].map(num => (
          <div
            key={num}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all border-4 ${step >= num ? 'bg-indigo-600 text-white border-white shadow-xl' : 'bg-white text-slate-300 border-slate-50'}`}
          >
            {num}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* CỘT TRÁI: NHẬP THÔNG TIN (FORM) */}
        <div className="lg:col-span-2 space-y-6">

          {/* STEP 1: BASIC INFO */}
          {step === 1 && (
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6 animate-in slide-in-from-left">
              <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Target size={20} className="text-indigo-600" /> 1. THÔNG TIN CHIẾN LƯỢC
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Tên sự kiện</label>
                  <input
                    className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 ring-indigo-500 font-bold"
                    placeholder="VD: Tech Expo 2026"
                    onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, name: e.target.value } })}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Địa điểm (Venue)</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 ring-indigo-500 font-bold" placeholder="Trung tâm SECC..." />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Ngày tổ chức</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input type="date" className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 ring-indigo-500 font-bold" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: MASTER PLAN (TASKS) */}
          {step === 2 && (
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6 animate-in slide-in-from-left">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                  <BrainCircuit size={20} className="text-indigo-600" /> 2. MASTER PLAN (LỘ TRÌNH)
                </h3>
                <button onClick={() => setFormData({ ...formData, tasks: [...formData.tasks, { id: Date.now(), task: '', team: '', duration: 1 }] })} className="p-2 bg-slate-100 rounded-xl text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all">
                  <Plus size={20} />
                </button>
              </div>
              <div className="space-y-3">
                {formData.tasks.map((t, idx) => (
                  <div key={t.id} className="flex gap-3 items-center p-4 bg-slate-50 rounded-2xl border border-white">
                    <input
                      className="flex-1 bg-transparent border-none font-bold text-sm focus:ring-0"
                      placeholder="Tên đầu việc..."
                      value={t.task}
                      onChange={(e) => {
                        const newTasks = [...formData.tasks];
                        newTasks[idx].task = e.target.value;
                        setFormData({ ...formData, tasks: newTasks });
                      }}
                    />
                    <select className="bg-white border-none rounded-lg text-[10px] font-black text-indigo-600 uppercase">
                      <option>Hậu cần</option>
                      <option>Creative</option>
                      <option>Nội dung</option>
                    </select>
                    <button onClick={() => setFormData({ ...formData, tasks: formData.tasks.filter(item => item.id !== t.id) })} className="text-slate-300 hover:text-red-500"><Trash2 size={16} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: HR & RISK */}
          {step === 3 && (
            <div className="space-y-6 animate-in slide-in-from-left">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                  <Users size={20} className="text-indigo-600" /> 3. BỘ MÁY NHÂN SỰ
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {formData.teams.map((team, idx) => (
                    <div key={idx} className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 relative group">
                      <input className="bg-transparent border-none font-black text-indigo-900 w-full focus:ring-0" value={team.name} />
                      <p className="text-[10px] font-bold text-indigo-400 uppercase mt-1">Leader: {team.leader}</p>
                    </div>
                  ))}
                  <button onClick={() => setFormData({ ...formData, teams: [...formData.teams, { name: 'Ban mới', leader: 'Chưa gán' }] })} className="border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center p-4 text-slate-400 hover:border-indigo-400 hover:text-indigo-400 transition-all">
                    <UserPlus size={24} />
                  </button>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                  <AlertTriangle size={20} className="text-amber-500" /> QUẢN TRỊ RỦI RO
                </h3>
                {formData.risks.map((risk, idx) => (
                  <div key={idx} className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex justify-between">
                    <div>
                      <p className="text-sm font-black text-amber-900">{risk.issue}</p>
                      <p className="text-xs text-amber-600">Giải pháp: {risk.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* CỘT PHẢI: TỔNG QUAN (PREVIEW) */}
        <div className="space-y-6">
          <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200 sticky top-6">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Tóm tắt sự kiện</h4>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-bold text-slate-500">Sự kiện:</span>
                <span className="text-xs font-black text-slate-800 uppercase">{formData.basic.name || '---'}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-bold text-slate-500">Tổng Task:</span>
                <span className="text-xs font-black text-indigo-600">{formData.tasks.length} hạng mục</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-bold text-slate-500">Ban bệ:</span>
                <span className="text-xs font-black text-indigo-600">{formData.teams.length} Teams</span>
              </div>
              <div className="pt-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase"><Landmark size={14} /> Dự trù Ngân sách</div>
                <div className="text-2xl font-black text-slate-900">120.000.000 <span className="text-xs text-slate-400">VND</span></div>
              </div>
            </div>

            <div className="pt-10 space-y-3">
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  BƯỚC TIẾP THEO <ChevronRight size={18} />
                </button>
              ) : (
                <button
                  onClick={() => {
                    // 1. Kiểm tra điều kiện bắt buộc (Validation)
                    if (!formData.basic.name) {
                      alert("Vui lòng nhập tên sự kiện trước khi kích hoạt!");
                      setStep(1); // Quay về bước 1 để nhập tên
                      return;
                    }

                    // 2. Gửi dữ liệu về App.jsx thông qua props
                    onCreateSuccess(formData);

                    // 3. Thông báo thành công (Tùy chọn)
                    console.log("Dữ liệu gửi đi:", formData);
                  }}
                  className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-black text-sm hover:shadow-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-100"
                >
                  XÁC NHẬN VẬN HÀNH <CheckCircle2 size={18} />
                </button>
              )}
              {step > 1 && <button onClick={() => setStep(step - 1)} className="w-full py-2 text-slate-400 font-bold text-xs hover:text-slate-600 transition-all">Quay lại bước trước</button>}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CreateEvent;