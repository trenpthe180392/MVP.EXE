import React, { useState } from 'react';
import { Sparkles, Users, ChevronRight, Plus, Trash2, BrainCircuit, CheckCircle2, ArrowRight } from 'lucide-react';

const CreateEvent = ({ onCreateSuccess }) => {
  const [step, setStep] = useState(1);
  const [loadingAI, setLoadingAI] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    finalTasks: []
  });
  const [aiSuggestions, setAiSuggestions] = useState([]);

  // 1. Logic AI Gen Task
  const handleAISuggest = () => {
    if (!formData.description) return alert("Vui lòng nhập mô tả sự kiện!");
    setLoadingAI(true);
    setTimeout(() => {
      setAiSuggestions([
        { id: 'ai1', task: "Khảo sát địa điểm & Sơ đồ 2D", team: "Ban Hậu cần", duration: 3 },
        { id: 'ai2', task: "Thiết kế Key Visual & POSM", team: "Ban Truyền thông", duration: 5 },
        { id: 'ai3', task: "Booking Nghệ sĩ & KOLs", team: "Ban Đối ngoại", duration: 7 },
        { id: 'ai4', task: "Lập bảng dự trù kinh phí chi tiết", team: "Ban Tài chính", duration: 2 },
      ]);
      setLoadingAI(false);
    }, 1500);
  };

  // 2. Thao tác ADD
  const addToFinal = (suggestedTask) => {
    if (formData.finalTasks.find(t => t.id === suggestedTask.id)) return;
    setFormData({
      ...formData,
      finalTasks: [...formData.finalTasks, { ...suggestedTask, status: 'Pending' }]
    });
    setAiSuggestions(aiSuggestions.filter(t => t.id !== suggestedTask.id));
  };

  // 3. Xóa Task
  const removeFromFinal = (taskId) => {
    setFormData({
      ...formData,
      finalTasks: formData.finalTasks.filter(t => t.id !== taskId)
    });
  };

  // 4. Hoàn tất (Gửi quà về App.jsx)
  const handleFinish = () => {
    if (!formData.name) return alert("Vui lòng nhập tên sự kiện!");
    onCreateSuccess({
      name: formData.name,
      description: formData.description,
      tasks: formData.finalTasks
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-center gap-4">
        <div className={`flex items-center gap-2 ${step === 1 ? 'text-indigo-600 font-bold' : 'text-slate-400'}`}>
          <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${step === 1 ? 'border-indigo-600 bg-indigo-50' : 'border-slate-300'}`}>1</span>
          Thông tin & AI Suggest
        </div>
        <ArrowRight size={16} className="text-slate-300" />
        <div className={`flex items-center gap-2 ${step === 2 ? 'text-indigo-600 font-bold' : 'text-slate-400'}`}>
          <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${step === 2 ? 'border-indigo-600 bg-indigo-50' : 'border-slate-300'}`}>2</span>
          Xác nhận
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden min-h-[500px]">
        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-x">
            <div className="p-8 space-y-6">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <BrainCircuit className="text-indigo-600" size={20} /> 1. Ý tưởng sự kiện
              </h3>
              <input
                type="text"
                placeholder="Tên sự kiện..."
                className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 ring-indigo-500 outline-none font-bold"
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <textarea
                placeholder="Mô tả sự kiện để AI gợi ý task..."
                className="w-full p-4 bg-slate-50 border-none rounded-2xl h-32 focus:ring-2 ring-indigo-500 outline-none"
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              <button onClick={handleAISuggest} disabled={loadingAI} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black">
                {loadingAI ? "Đang phân tích..." : "GỢI Ý KẾ HOẠCH BẰNG AI ✨"}
              </button>

              <div className="space-y-3 pt-4">
                {aiSuggestions.map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-white border border-slate-100 rounded-xl">
                    <span className="text-sm font-bold">{item.task}</span>
                    <button onClick={() => addToFinal(item)} className="bg-indigo-50 text-indigo-600 p-2 rounded-lg hover:bg-indigo-600 hover:text-white">
                      <Plus size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-slate-50/50">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                <CheckCircle2 className="text-emerald-500" size={20} /> 2. Task đã chọn ({formData.finalTasks.length})
              </h3>
              <div className="space-y-3">
                {formData.finalTasks.map((task) => (
                  <div key={task.id} className="flex justify-between items-center p-4 bg-white rounded-2xl shadow-sm border border-emerald-100">
                    <span className="text-sm font-black">{task.task}</span>
                    <button onClick={() => removeFromFinal(task.id)} className="text-slate-300 hover:text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
              {formData.finalTasks.length > 0 && (
                <button onClick={() => setStep(2)} className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-black mt-6">
                  TIẾP THEO <ChevronRight size={20} className="inline"/>
                </button>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="p-12 text-center space-y-8 animate-in slide-in-from-right">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600">
                 <CheckCircle2 size={40} />
              </div>
              <h3 className="text-2xl font-bold">Xác nhận tạo sự kiện</h3>
              <p className="text-slate-500 mb-8">Bạn đã chọn {formData.finalTasks.length} task lớn từ AI.</p>
              <button onClick={handleFinish} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-lg">
                XÁC NHẬN & TẠO SỰ KIỆN THẬT
              </button>
              <button onClick={() => setStep(1)} className="mt-4 text-slate-400 font-bold hover:underline">Quay lại chỉnh sửa</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateEvent;