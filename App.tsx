import React, { useState } from 'react';
import { FileBarChart, Calendar, User, Eye } from 'lucide-react';
import ReportView from './components/ReportView';
import AppointmentView from './components/AppointmentView';
import ProfileView from './components/ProfileView';
import { Tab, VisionRecord, StudentProfile } from './types';

// Mock Data Source (simulating API response)
const MOCK_VISION_DATA: VisionRecord[] = [
  { date: '2023-09', leftEye: 5.0, rightEye: 5.0, leftDiopter: 0.0, rightDiopter: 0.0 },
  { date: '2024-03', leftEye: 4.9, rightEye: 5.0, leftDiopter: -0.50, rightDiopter: 0.0 },
  { date: '2024-09', leftEye: 4.8, rightEye: 4.9, leftDiopter: -0.75, rightDiopter: -0.25 },
  { date: '2025-03', leftEye: 4.6, rightEye: 4.8, leftDiopter: -1.25, rightDiopter: -0.50 },
  { date: '2025-09', leftEye: 4.5, rightEye: 4.8, leftDiopter: -1.75, rightDiopter: -0.50 },
];

const MOCK_PROFILE: StudentProfile = {
  id: 'STU-2025-8821',
  name: '陈小明',
  age: 12,
  school: '北京市第一实验小学',
  avatarUrl: ''
};

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<Tab>(Tab.REPORT);

  return (
    <div className="min-h-screen bg-slate-50 relative max-w-md mx-auto shadow-2xl overflow-hidden flex flex-col">
      {/* Top Navigation Bar (Mobile Style) */}
      <header className="bg-white px-4 pt-4 pb-2 sticky top-0 z-20 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
           <div className="bg-blue-600 text-white p-1.5 rounded-lg">
             <Eye className="w-5 h-5" />
           </div>
           <h1 className="font-bold text-lg text-gray-800 tracking-tight">护眼小卫士</h1>
        </div>
        <div className="text-xs font-medium bg-gray-100 px-3 py-1 rounded-full text-gray-600">
          学生端
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 overflow-y-auto no-scrollbar">
        {currentTab === Tab.REPORT && <ReportView data={MOCK_VISION_DATA} />}
        {currentTab === Tab.CARE && <AppointmentView />}
        {currentTab === Tab.PROFILE && <ProfileView profile={MOCK_PROFILE} />}
      </main>

      {/* Bottom Tab Bar */}
      <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full max-w-md pb-safe">
        <div className="flex justify-around items-center h-16">
          <button 
            onClick={() => setCurrentTab(Tab.REPORT)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${currentTab === Tab.REPORT ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <FileBarChart className={`w-6 h-6 ${currentTab === Tab.REPORT ? 'fill-blue-100' : ''}`} />
            <span className="text-[10px] font-medium">报告</span>
          </button>
          
          <button 
            onClick={() => setCurrentTab(Tab.CARE)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${currentTab === Tab.CARE ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Calendar className={`w-6 h-6 ${currentTab === Tab.CARE ? 'fill-blue-100' : ''}`} />
            <span className="text-[10px] font-medium">服务</span>
          </button>

          <button 
            onClick={() => setCurrentTab(Tab.PROFILE)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${currentTab === Tab.PROFILE ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <User className={`w-6 h-6 ${currentTab === Tab.PROFILE ? 'fill-blue-100' : ''}`} />
            <span className="text-[10px] font-medium">我的</span>
          </button>
        </div>
      </nav>
      
      {/* Safe Area Padding for mobile bottom bars */}
      <div className="h-6 w-full bg-white fixed bottom-0 max-w-md -z-10"></div>
    </div>
  );
};

export default App;