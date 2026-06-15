import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  Sparkles, 
  Sliders, 
  Award, 
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import Layout from '../components/Layout';
import API from '../services/api';

interface GrowthProfile {
  careerGoal: string;
  clarityScore: number;
  confidenceScore: number;
  skillReadinessScore: number;
  growthScore: number;
}

const GrowthDashboard: React.FC = () => {
  const [profile, setProfile] = useState<GrowthProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form states for slider updates
  const [clarity, setClarity] = useState(0);
  const [confidence, setConfidence] = useState(0);
  const [readiness, setReadiness] = useState(0);
  const [careerGoal, setCareerGoal] = useState('');

  const fetchProfile = async () => {
    try {
      const response = await API.get('/api/growth/profile');
      if (response.data?.success) {
        const data = response.data.data;
        setProfile(data);
        setClarity(data.clarityScore || 0);
        setConfidence(data.confidenceScore || 0);
        setReadiness(data.skillReadinessScore || 0);
        setCareerGoal(data.careerGoal || '');
      }
    } catch (err) {
      setApiError('Failed to retrieve growth profile metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdateScores = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    setSuccessMessage(null);
    try {
      const response = await API.post('/api/growth/update-scores', {
        clarityScore: clarity,
        confidenceScore: confidence,
        skillReadinessScore: readiness,
        careerGoal: careerGoal
      });
      if (response.data?.success) {
        setProfile(response.data.data);
        setSuccessMessage('Growth metrics updated successfully!');
        setTimeout(() => setSuccessMessage(null), 3000);
      }
    } catch (err: any) {
      setApiError(err.response?.data?.message || 'Failed to submit score updates.');
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex flex-col gap-6 animate-pulse">
          <div className="h-48 bg-slate-800/40 rounded-3xl"></div>
          <div className="h-96 bg-slate-800/40 rounded-3xl"></div>
        </div>
      </Layout>
    );
  }

  // Trend mapping seed data
  const trendData = [
    { name: 'Week 1', Clarity: 20, Confidence: 15, Readiness: 10 },
    { name: 'Week 2', Clarity: 40, Confidence: 30, Readiness: 20 },
    { name: 'Week 3', Clarity: 60, Confidence: 50, Readiness: 35 },
    { name: 'Week 4', 
      Clarity: profile?.clarityScore || 0, 
      Confidence: profile?.confidenceScore || 0, 
      Readiness: profile?.skillReadinessScore || 0 
    },
  ];

  return (
    <Layout>
      <div className="space-y-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-neon">
            <TrendingUp className="w-5.5 h-5.5" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-200">Growth Report</h2>
            <p className="text-xs text-slate-400 font-light">Track clarity, career confidence, and overall skill preparation metrics.</p>
          </div>
        </div>

        {successMessage && (
          <div className="p-3 bg-emerald-500/20 border border-emerald-500/50 rounded-xl text-emerald-300 text-xs text-center">
            {successMessage}
          </div>
        )}

        {apiError && (
          <div className="p-3 bg-rose-500/20 border border-rose-500/50 rounded-xl text-rose-300 text-xs text-center">
            {apiError}
          </div>
        )}

        {/* Dashboard Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Slider Editor - Left */}
          <div className="lg:col-span-1 glass-panel p-6 rounded-3xl border border-slate-800/80 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800/50 pb-4">
              <Sliders className="w-5 h-5 text-blue-400" />
              <h3 className="text-sm font-bold text-slate-200">Adjust Profile Metrics</h3>
            </div>

            <form onSubmit={handleUpdateScores} className="space-y-6">
              {/* Goal Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 block">Active Career Path</label>
                <input
                  type="text"
                  className="w-full px-4.5 py-2.5 rounded-xl glass-input text-xs"
                  value={careerGoal}
                  onChange={(e) => setCareerGoal(e.target.value)}
                  placeholder="e.g. Full Stack Developer"
                />
              </div>

              {/* Clarity */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">Career Clarity</span>
                  <span className="text-blue-400">{clarity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  value={clarity}
                  onChange={(e) => setClarity(Number(e.target.value))}
                />
              </div>

              {/* Confidence */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">Confidence Index</span>
                  <span className="text-violet-400">{confidence}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
                  value={confidence}
                  onChange={(e) => setConfidence(Number(e.target.value))}
                />
              </div>

              {/* Readiness */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400">Skill Readiness</span>
                  <span className="text-cyan-400">{readiness}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                  value={readiness}
                  onChange={(e) => setReadiness(Number(e.target.value))}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-md mt-4"
              >
                Save Score Updates
              </button>
            </form>
          </div>

          {/* Recharts Analytics Panel - Right */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel p-6 rounded-3xl border border-slate-800/80 flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-slate-800/50 pb-4">
                <h3 className="text-sm font-bold text-slate-200">Historical Metric Analytics</h3>
                <span className="text-xs text-slate-500">Updates live on save</span>
              </div>

              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155/30" />
                    <XAxis dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748B" fontSize={11} tickLine={false} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px' }}
                      labelStyle={{ color: '#94A3B8' }}
                    />
                    <Line type="monotone" dataKey="Clarity" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="Confidence" stroke="#7C3AED" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="Readiness" stroke="#06B6D4" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Chart Legend */}
              <div className="flex justify-center gap-6 text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Clarity</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-violet-500"></span> Confidence</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span> Skill Readiness</span>
              </div>
            </div>

            {/* Weekly Insights Summary */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800/80 space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" /> Weekly Career Growth Insights
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-800/30 border border-slate-800/40 space-y-1">
                  <h4 className="text-xs font-bold text-slate-200">Current Focus:</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                    Your Skill Readiness is currently at {profile?.skillReadinessScore}%. Complete more roadmap courses or build prototype code files to push this indicator forward.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/30 border border-slate-800/40 space-y-1">
                  <h4 className="text-xs font-bold text-slate-200">Reassurance Point:</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                    Your Confidence score is currently at {profile?.confidenceScore}%. Keep conversing with CampusGPT to learn coping exercises for student stress.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default GrowthDashboard;
