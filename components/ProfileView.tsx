import React, { useState } from 'react';
import { User, Bell, FileText, ChevronRight, Shield, LogOut, ArrowLeft, History, Activity, Glasses, Users, Phone, Plus } from 'lucide-react';
import { StudentProfile } from '../types';

interface ProfileViewProps {
  profile: StudentProfile;
}

// 模拟健康档案数据
const HEALTH_RECORDS = {
  screenings: [
    { date: '2025-09-15', hospital: '市儿童眼科医院', result: '左眼4.5 / 右眼4.8' },
    { date: '2025-03-10', hospital: '学校统一筛查', result: '左眼4.6 / 右眼4.8' },
    { date: '2024-09-20', hospital: '学校统一筛查', result: '左眼4.8 / 右眼4.9' },
  ],
  diagnoses: [
    { date: '2025-09-20', doctor: '张主任', hospital: '市儿童眼科医院', content: '双眼屈光不正，左眼低度近视发展趋势，建议医学验光配镜。' }
  ],
  interventions: [
    { type: '配镜方案', date: '2025-09-20', detail: '左眼-1.75DS，右眼-0.50DS' },
    { type: '行为干预', date: '持续进行', detail: '每日户外活动2小时，减少近距离用眼，每20分钟远眺。' }
  ]
};

// 模拟家庭成员数据
const FAMILY_MEMBERS = [
  { relation: '本人', name: '陈小明', phone: '身份证 110***********8821' },
  { relation: '父亲', name: '陈建国', phone: '138****1234' },
  { relation: '母亲', name: '李美丽', phone: '139****5678' },
];

const ProfileView: React.FC<ProfileViewProps> = ({ profile }) => {
  const [view, setView] = useState<'main' | 'health' | 'family'>('main');

  // --- 子页面：健康档案 ---
  if (view === 'health') {
    return (
      <div className="pb-24 animate-fade-in bg-white min-h-full">
        {/* 顶部导航 */}
        <div className="sticky top-0 bg-white z-10 px-4 py-3 border-b border-gray-100 flex items-center gap-2">
          <button onClick={() => setView('main')} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h2 className="text-lg font-bold text-gray-800">健康档案</h2>
        </div>
        
        <div className="p-4 space-y-6">
          {/* 历次筛查记录 */}
          <section>
            <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider">
              <History className="w-5 h-5 text-blue-500" /> 历次筛查记录
            </h3>
            <div className="space-y-3">
              {HEALTH_RECORDS.screenings.map((item, idx) => (
                <div key={idx} className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700 text-sm">{item.date}</span>
                    <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{item.hospital}</span>
                  </div>
                  <div className="text-sm text-gray-600">结果: <span className="font-medium text-gray-900">{item.result}</span></div>
                </div>
              ))}
            </div>
          </section>

          {/* 诊断结论 */}
          <section>
            <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider">
              <Activity className="w-5 h-5 text-emerald-500" /> 医院复查诊断
            </h3>
            <div className="space-y-3">
               {HEALTH_RECORDS.diagnoses.map((item, idx) => (
                <div key={idx} className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                  <div className="flex justify-between text-xs text-gray-500 mb-2">
                    <span>{item.date}</span>
                    <span>{item.doctor} · {item.hospital}</span>
                  </div>
                  <p className="text-gray-800 text-sm font-medium leading-relaxed">{item.content}</p>
                </div>
               ))}
            </div>
          </section>

          {/* 干预方案 */}
          <section>
            <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider">
              <Glasses className="w-5 h-5 text-amber-500" /> 干预与矫正方案
            </h3>
             <div className="space-y-3">
               {HEALTH_RECORDS.interventions.map((item, idx) => (
                <div key={idx} className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0"></div>
                  <div>
                    <div className="font-bold text-gray-800 text-sm">{item.type}</div>
                    <div className="text-sm text-gray-600 mt-1 leading-snug">{item.detail}</div>
                  </div>
                </div>
               ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // --- 子页面：家庭管理 ---
  if (view === 'family') {
    return (
      <div className="pb-24 animate-fade-in bg-white min-h-full">
         <div className="sticky top-0 bg-white z-10 px-4 py-3 border-b border-gray-100 flex items-center gap-2">
          <button onClick={() => setView('main')} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h2 className="text-lg font-bold text-gray-800">家庭管理</h2>
        </div>

        <div className="p-4">
          <div className="bg-blue-50 p-4 rounded-xl mb-6 flex items-start gap-3 border border-blue-100">
             <div className="bg-white p-1.5 rounded-full text-blue-600 shrink-0">
               <Shield className="w-4 h-4" />
             </div>
             <div>
               <h3 className="font-bold text-blue-900 text-sm">账户安全保护中</h3>
               <p className="text-xs text-blue-700 mt-1 leading-relaxed">已开启实名认证，敏感信息已进行脱敏处理。如需修改监护人信息，请联系学校管理员。</p>
             </div>
          </div>

          <h3 className="font-bold text-gray-800 mb-4 px-1 text-sm">已绑定成员</h3>
          <div className="space-y-3">
            {FAMILY_MEMBERS.map((member, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-4">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 ${member.relation === '本人' ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
                      {member.relation === '本人' ? '🎓' : <User className="w-5 h-5" />}
                   </div>
                   <div>
                     <div className="flex items-center gap-2">
                       <span className="font-bold text-gray-800">{member.name}</span>
                       <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${member.relation === '本人' ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>{member.relation}</span>
                     </div>
                     <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                       {member.relation !== '本人' && <Phone className="w-3 h-3" />}
                       {member.phone}
                     </div>
                   </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300" />
              </div>
            ))}
          </div>

          <button className="w-full mt-6 border border-dashed border-gray-300 rounded-2xl p-4 flex items-center justify-center gap-2 text-gray-500 hover:bg-gray-50 hover:border-blue-400 hover:text-blue-600 transition-all active:scale-[0.99]">
            <Plus className="w-5 h-5" />
            <span className="font-medium text-sm">绑定新成员</span>
          </button>
        </div>
      </div>
    );
  }

  // --- 主页面 ---
  return (
    <div className="pb-24 animate-fade-in">
      {/* 头部卡片 */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-lg shadow-blue-200 mb-6 relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center text-2xl backdrop-blur-sm">
            <span role="img" aria-label="student">🎓</span>
          </div>
          <div>
            <h2 className="text-xl font-bold">{profile.name}</h2>
            <p className="text-blue-100 text-sm mt-0.5">{profile.school} • {profile.age}岁</p>
            <div className="mt-2 inline-flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded text-[10px] font-medium backdrop-blur-md border border-white/10">
              <Shield className="w-3 h-3" />
              已实名认证
            </div>
          </div>
        </div>
      </div>

      {/* 消息通知 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-6 overflow-hidden">
        <div className="p-4 border-b border-gray-50 flex items-center gap-2">
          <Bell className="w-5 h-5 text-orange-500" />
          <h3 className="font-bold text-gray-800 text-sm">消息通知</h3>
          <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">2</span>
        </div>
        <div className="divide-y divide-gray-50">
          <div className="p-4 hover:bg-gray-50 transition-colors cursor-pointer active:bg-gray-100">
            <div className="flex justify-between items-start mb-1">
              <span className="font-semibold text-sm text-gray-800">筛查报告已生成</span>
              <span className="text-xs text-gray-400">上午 10:30</span>
            </div>
            <p className="text-xs text-gray-500 line-clamp-1">2025年9月的筛查结果现已可查看。</p>
          </div>
          <div className="p-4 hover:bg-gray-50 transition-colors cursor-pointer active:bg-gray-100">
             <div className="flex justify-between items-start mb-1">
              <span className="font-semibold text-sm text-gray-800">复查提醒</span>
              <span className="text-xs text-gray-400">昨天</span>
            </div>
            <p className="text-xs text-gray-500 line-clamp-1">距离您上次检查已超过6个月，建议及时复查。</p>
          </div>
        </div>
      </div>

      {/* 菜单选项 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div 
          onClick={() => setView('health')}
          className="p-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer border-b border-gray-50 active:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="font-medium text-gray-800 text-sm">健康档案</div>
              <div className="text-xs text-gray-400 mt-0.5">历次筛查报告、复查诊断与处方</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-300" />
        </div>

        <div 
          onClick={() => setView('family')}
          className="p-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer border-b border-gray-50 active:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="font-medium text-gray-800 text-sm">家庭管理</div>
              <div className="text-xs text-gray-400 mt-0.5">管理关联账户与监护人</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-300" />
        </div>
      </div>

      <button className="w-full mt-6 flex items-center justify-center gap-2 text-gray-400 hover:text-red-500 text-sm font-medium py-3 transition-colors">
        <LogOut className="w-4 h-4" />
        退出登录
      </button>
    </div>
  );
};

export default ProfileView;