import React, { useState } from 'react';
import { MapPin, Star, Calendar, Clock, ChevronRight } from 'lucide-react';
import { Hospital } from '../types';

const MOCK_HOSPITALS: Hospital[] = [
  {
    id: '1',
    name: '市儿童眼科医院',
    distance: '1.2 km',
    rating: 4.9,
    tags: ['公立三甲', '近视专科'],
    slots: ['09:00', '10:30', '14:00']
  },
  {
    id: '2',
    name: '光明视力诊所',
    distance: '3.5 km',
    rating: 4.7,
    tags: ['无需排队', '专家坐诊'],
    slots: ['11:00', '15:30', '16:00']
  },
  {
    id: '3',
    name: '中心医院眼科部',
    distance: '5.0 km',
    rating: 4.5,
    tags: ['综合门诊', '医保定点'],
    slots: ['08:30', '09:00', '14:30']
  }
];

const AppointmentView: React.FC = () => {
  const [step, setStep] = useState<'list' | 'date'>('list');
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  // Generate next 5 days
  const dates = Array.from({ length: 5 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      day: d.getDate(),
      weekday: d.toLocaleDateString('zh-CN', { weekday: 'short' }),
      fullDate: d.toISOString()
    };
  });

  if (step === 'date' && selectedHospital) {
    return (
      <div className="pb-24 animate-fade-in space-y-4">
        <button 
          onClick={() => setStep('list')}
          className="flex items-center text-gray-500 mb-2 hover:text-gray-800"
        >
          <ChevronRight className="w-5 h-5 rotate-180" /> 返回列表
        </button>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-1">{selectedHospital.name}</h2>
          <div className="flex items-center text-gray-500 text-sm gap-2 mb-4">
            <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-semibold">推荐</span>
            <span>{selectedHospital.distance}</span>
          </div>

          <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4" /> 选择日期
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {dates.map((d, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedDate(idx)}
                className={`flex-shrink-0 w-16 h-20 rounded-xl flex flex-col items-center justify-center border transition-all ${
                  selectedDate === idx 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                    : 'bg-white border-gray-200 text-gray-600 hover:border-blue-300'
                }`}
              >
                <span className="text-xs font-medium uppercase opacity-80">{d.weekday}</span>
                <span className="text-xl font-bold">{d.day}</span>
              </button>
            ))}
          </div>

          {selectedDate !== null && (
            <div className="mt-6 animate-fade-in">
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" /> 可选时段
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {selectedHospital.slots.map((slot) => (
                  <button key={slot} className="py-2 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 font-medium text-sm">
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">智能推荐</h2>
        <div className="text-sm text-blue-600 font-medium">地图模式</div>
      </div>

      <div className="space-y-4">
        {MOCK_HOSPITALS.map((hospital) => (
          <div 
            key={hospital.id}
            onClick={() => {
              setSelectedHospital(hospital);
              setStep('date');
            }}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 active:scale-[0.98] transition-transform cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-gray-800 text-lg">{hospital.name}</h3>
              <div className="flex items-center text-amber-500 gap-1 text-sm font-bold">
                <Star className="w-4 h-4 fill-current" />
                {hospital.rating}
              </div>
            </div>
            
            <div className="flex items-center text-gray-500 text-sm mt-1 gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>距离 {hospital.distance}</span>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {hospital.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                  {tag}
                </span>
              ))}
            </div>

            <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-xl font-semibold text-sm shadow-md shadow-blue-200">
              立即预约
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppointmentView;