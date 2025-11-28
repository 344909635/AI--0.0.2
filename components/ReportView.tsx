import React, { useEffect, useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { Activity, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { VisionRecord, AIAnalysisResult } from '../types';
import { analyzeVisionData } from '../services/geminiService';

interface ReportViewProps {
  data: VisionRecord[];
}

const ReportView: React.FC<ReportViewProps> = ({ data }) => {
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      const result = await analyzeVisionData(data);
      setAnalysis(result);
      setLoading(false);
    };
    fetchAnalysis();
  }, [data]);

  const getSeverityColor = (severity?: string) => {
    switch(severity) {
      case 'Critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'Warning': return 'text-amber-600 bg-amber-50 border-amber-200';
      default: return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    }
  };

  const getSeverityIcon = (severity?: string) => {
    switch(severity) {
      case 'Critical': return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'Warning': return <Info className="w-5 h-5 text-amber-600" />;
      default: return <CheckCircle className="w-5 h-5 text-emerald-600" />;
    }
  };

  return (
    <div className="space-y-6 pb-24 animate-fade-in">
      {/* Header Summary Card */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h2 className="text-lg font-bold text-gray-800">最新筛查</h2>
            <p className="text-sm text-gray-500">{data[data.length - 1].date}</p>
          </div>
          <div className="flex space-x-2">
             <div className="text-center p-2 bg-blue-50 rounded-lg min-w-[70px]">
                <div className="text-xs text-blue-600 font-medium">左眼</div>
                <div className="text-lg font-bold text-blue-800">{data[data.length - 1].leftEye}</div>
             </div>
             <div className="text-center p-2 bg-blue-50 rounded-lg min-w-[70px]">
                <div className="text-xs text-blue-600 font-medium">右眼</div>
                <div className="text-lg font-bold text-blue-800">{data[data.length - 1].rightEye}</div>
             </div>
          </div>
        </div>
      </div>

      {/* Trend Chart */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-md font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-blue-500" />
          视力趋势 (LogMAR)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{fontSize: 12}} stroke="#9ca3af" />
              <YAxis domain={[4.0, 5.3]} tick={{fontSize: 12}} stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="top" height={36}/>
              <Line 
                type="monotone" 
                dataKey="leftEye" 
                name="左眼"
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} 
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="rightEye" 
                name="右眼"
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} 
                activeDot={{ r: 6 }}
              />
              {/* Reference Line for "Low Vision" could be added here */}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gemini AI Analysis */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h3 className="font-bold">AI 智能分析</h3>
          </div>
          {loading && <span className="text-xs bg-white/20 px-2 py-1 rounded-full animate-pulse">分析中...</span>}
        </div>
        
        <div className="p-5">
          {loading ? (
            <div className="space-y-3">
              <div className="h-4 bg-gray-100 rounded animate-pulse w-3/4"></div>
              <div className="h-4 bg-gray-100 rounded animate-pulse w-full"></div>
              <div className="h-4 bg-gray-100 rounded animate-pulse w-5/6"></div>
            </div>
          ) : analysis ? (
            <div className="space-y-4">
              <div className={`p-3 rounded-xl border flex items-start gap-3 ${getSeverityColor(analysis.severity)}`}>
                <div className="mt-0.5 shrink-0">{getSeverityIcon(analysis.severity)}</div>
                <div>
                  <div className="font-bold">{analysis.status}</div>
                  <p className="text-sm opacity-90 mt-1 leading-relaxed">
                    {analysis.summary}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">医生 AI 建议</h4>
                <ul className="space-y-2">
                  {analysis.advice.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="flex-shrink-0 w-5 h-5 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">{idx + 1}</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-4">无法加载分析报告。</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportView;