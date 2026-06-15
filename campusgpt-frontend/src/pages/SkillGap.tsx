import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Map, 
  BookOpen, 
  CheckCircle, 
  AlertTriangle,
  PlayCircle,
  HelpCircle,
  TrendingUp
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import Layout from '../components/Layout';
import API from '../services/api';

interface SkillAnalysisForm {
  careerGoal: string;
  currentSkills: string;
}

interface SkillAnalysisResult {
  currentSkills: string[];
  missingSkills: string[];
  prioritySkills: string[];
  skillReadinessScore: number;
  recommendations: string[];
  roadmap: string[];
}

const SkillGap: React.FC = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SkillAnalysisResult | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const { register, handleSubmit, setValue } = useForm<SkillAnalysisForm>({
    defaultValues: {
      careerGoal: '',
      currentSkills: '',
    }
  });

  useEffect(() => {
    // If navigated from career matches page, pre-fill values
    if (location.state?.careerGoal) {
      setValue('careerGoal', location.state.careerGoal);
    }
    if (location.state?.currentSkills) {
      setValue('currentSkills', location.state.currentSkills);
    }
  }, [location.state, setValue]);

  const onSubmit = async (data: SkillAnalysisForm) => {
    setLoading(true);
    setApiError(null);
    try {
      const response = await API.post('/api/skills/analyze', data);
      if (response.data?.success) {
        setResult(response.data.data);
      } else {
        setApiError('Failed to retrieve analysis.');
      }
    } catch (err: any) {
      setApiError(err.response?.data?.message || 'Server error. Please ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const chartData = result ? [
    { name: 'Your Skills', score: result.skillReadinessScore, color: '#06B6D4' },
    { name: 'Required Gap', score: 100 - result.skillReadinessScore, color: '#334155' }
  ] : [];

  return (
    <Layout>
      <div className="space-y-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-neon">
            <Zap className="w-5.5 h-5.5" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-200">Skill Gap Analyzer</h2>
            <p className="text-xs text-slate-400 font-light">Input your target career goal and evaluate how close you are to industry readiness.</p>
          </div>
        </div>

        {/* Input Form Card */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800/80 shadow-md">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Target Career Goal</label>
                <input
                  type="text"
                  placeholder="e.g. Full Stack Developer"
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                  {...register('careerGoal', { required: true })}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Your Current Skills</label>
                <input
                  type="text"
                  placeholder="e.g. HTML, CSS, basic JavaScript, Java"
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm"
                  {...register('currentSkills', { required: true })}
                />
              </div>
            </div>

            {apiError && (
              <p className="text-rose-400 text-xs text-center">{apiError}</p>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 font-bold text-sm shadow-neon transition-all flex items-center gap-2"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-slate-100 border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    Compare & Analyze Gaps <Zap className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Results Panel */}
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Left Column: Speedometer Score & Chart */}
            <div className="md:col-span-1 glass-panel p-6 rounded-3xl border border-slate-800/80 flex flex-col items-center justify-center text-center gap-6">
              <div className="space-y-1">
                <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Readiness Index</span>
                <h3 className="text-4xl font-black text-cyan-400 mt-1">{result.skillReadinessScore}%</h3>
              </div>

              <div className="w-full h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#64748B" fontSize={10} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155' }} />
                    <Bar dataKey="score" radius={[6, 6, 0, 0]} barSize={25} fill="#06B6D4" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed font-light">
                This score represents how closely your listed capabilities match standard templates from the industry database.
              </p>
            </div>

            {/* Right Column: Gaps & Timelines */}
            <div className="md:col-span-2 space-y-6">
              {/* Skill Breakdown Lists */}
              <div className="glass-panel p-6 rounded-3xl border border-slate-800/80 space-y-5">
                <h3 className="text-sm font-bold text-slate-300">Competency Breakdown</h3>
                
                {/* Current */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5" /> What You Have
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {result.currentSkills.map((s, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 font-semibold">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Missing */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-rose-400 tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> Missing Requirements
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {result.missingSkills.map((s, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 font-semibold">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Priority */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-yellow-400 tracking-wider flex items-center gap-1.5">
                    <PlayCircle className="w-3.5 h-3.5" /> Core Focus Area Next
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {result.prioritySkills.map((s, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-xs text-yellow-300 font-semibold">{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recommendations & Roadmap */}
              <div className="glass-panel p-6 rounded-3xl border border-slate-800/80 space-y-6">
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                    <BookOpen className="w-4.5 h-4.5 text-blue-400" /> Learning Recommendations
                  </h3>
                  <ul className="text-xs text-slate-400 space-y-2 list-disc list-inside font-light leading-relaxed">
                    {result.recommendations.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-800/40">
                  <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                    <Map className="w-4.5 h-4.5 text-violet-400" /> Weekly Learning Timeline
                  </h3>
                  <div className="relative border-l border-slate-800/80 pl-6 ml-3 space-y-5">
                    {result.roadmap.map((step, idx) => (
                      <div key={idx} className="relative">
                        <span className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-slate-900 border border-cyan-500 flex items-center justify-center text-[8px] font-bold text-cyan-400 shadow-neon">
                          {idx + 1}
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed font-light">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
};

export default SkillGap;
