import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Compass, 
  MessageSquare, 
  Zap, 
  TrendingUp, 
  CheckCircle,
  HelpCircle,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import Layout from '../components/Layout';
import API from '../services/api';

interface GrowthProfile {
  careerGoal: string;
  clarityScore: number;
  confidenceScore: number;
  skillReadinessScore: number;
  growthScore: number;
}

const Dashboard: React.FC = () => {
  const [profile, setProfile] = useState<GrowthProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get('/api/growth/profile');
        if (response.data?.success) {
          setProfile(response.data.data);
        }
      } catch (err: any) {
        setError('Failed to fetch dashboard metrics. Please log in again.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="flex flex-col gap-6 animate-pulse">
          <div className="h-40 bg-slate-800/40 rounded-3xl"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 bg-slate-800/40 rounded-2xl"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-80 bg-slate-800/40 rounded-3xl"></div>
            <div className="h-80 bg-slate-800/40 rounded-3xl"></div>
          </div>
        </div>
      </Layout>
    );
  }

  const hasCompletedIkigai = profile && profile.careerGoal && profile.careerGoal !== 'Not Set Yet' && profile.careerGoal !== 'Not Set';

  // Chart seed data mapping metrics
  const radarData = profile ? [
    { name: 'Clarity', value: profile.clarityScore, color: '#3B82F6' },
    { name: 'Confidence', value: profile.confidenceScore, color: '#7C3AED' },
    { name: 'Readiness', value: profile.skillReadinessScore, color: '#06B6D4' },
    { name: 'Overall', value: profile.growthScore, color: '#10B981' },
  ] : [];

  const trendData = [
    { name: 'Week 1', score: 20 },
    { name: 'Week 2', score: 35 },
    { name: 'Week 3', score: profile ? Math.max(20, profile.growthScore - 15) : 35 },
    { name: 'Week 4', score: profile ? profile.growthScore : 65 },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome / Profile Header */}
        <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800/80 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Student Dashboard</span>
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">
              Grow with <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">CampusGPT</span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base max-w-xl font-light">
              {hasCompletedIkigai 
                ? `Your current active pathway: ${profile?.careerGoal}. Keep chatting with your AI coach to optimize your scores.`
                : "Welcome! To unlock personalized roadmaps and chatbot capabilities, start by completing your IKIGAI assessment."}
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center p-4 bg-slate-900/60 border border-slate-800 rounded-2xl w-full md:w-auto">
            <span className="text-xs text-slate-400 uppercase font-semibold">Growth Index</span>
            <span className="text-4xl md:text-5xl font-black text-emerald-400 mt-1">
              {profile?.growthScore}%
            </span>
          </div>
        </div>

        {/* Quick Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between border border-slate-800/60">
            <span className="text-xs text-slate-400 font-medium">Career Goal</span>
            <span className="text-sm md:text-base font-bold text-slate-200 mt-2 truncate">
              {profile?.careerGoal || 'Not Started'}
            </span>
          </div>
          <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between border border-slate-800/60">
            <span className="text-xs text-slate-400 font-medium">Clarity Score</span>
            <span className="text-2xl font-bold text-blue-400 mt-2">{profile?.clarityScore}%</span>
          </div>
          <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between border border-slate-800/60">
            <span className="text-xs text-slate-400 font-medium">Confidence Score</span>
            <span className="text-2xl font-bold text-violet-400 mt-2">{profile?.confidenceScore}%</span>
          </div>
          <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between border border-slate-800/60">
            <span className="text-xs text-slate-400 font-medium">Skill Readiness</span>
            <span className="text-2xl font-bold text-cyan-400 mt-2">{profile?.skillReadinessScore}%</span>
          </div>
        </div>

        {/* Empty State warning for IKIGAI */}
        {!hasCompletedIkigai && (
          <div className="glass-panel p-8 rounded-3xl border border-yellow-500/20 bg-yellow-500/5 flex flex-col md:flex-row items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 border border-yellow-500 flex items-center justify-center text-yellow-400 shrink-0">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="flex-1 text-center md:text-left space-y-1">
              <h4 className="text-lg font-bold text-slate-200">IKIGAI Assessment Pending</h4>
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                Discover your passion overlap and get your top-suitability matching careers generated by Gemini AI. Takes less than 3 minutes.
              </p>
            </div>
            <Link 
              to="/ikigai" 
              className="px-6 py-3 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold text-sm shadow-md hover:scale-105 transition-all shrink-0 flex items-center gap-1.5"
            >
              Start Quiz <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Quick Actions List */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-300">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <Link to="/ikigai" className="glass-panel p-5 rounded-2xl hover:border-blue-500/50 hover:bg-slate-800/40 transition-all flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">IKIGAI Quiz</h4>
                <p className="text-[10px] text-slate-400">Re-take assessment</p>
              </div>
            </Link>

            <Link to="/chat" className="glass-panel p-5 rounded-2xl hover:border-violet-500/50 hover:bg-slate-800/40 transition-all flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">CampusGPT Chat</h4>
                <p className="text-[10px] text-slate-400">Talk with AI Coach</p>
              </div>
            </Link>

            <Link to="/skills" className="glass-panel p-5 rounded-2xl hover:border-cyan-500/50 hover:bg-slate-800/40 transition-all flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">Analyze Skills</h4>
                <p className="text-[10px] text-slate-400">Check gap & roadmap</p>
              </div>
            </Link>

            <Link to="/growth" className="glass-panel p-5 rounded-2xl hover:border-emerald-500/50 hover:bg-slate-800/40 transition-all flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">Growth Report</h4>
                <p className="text-[10px] text-slate-400">View performance</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Charts & Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Growth Trend Area Chart */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800/60 flex flex-col">
            <h4 className="text-sm font-bold text-slate-400 mb-4 uppercase tracking-wider">Growth Index Trend</h4>
            <div className="flex-1 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px' }}
                    labelStyle={{ color: '#94A3B8' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Breakdown Bar Chart */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800/60 flex flex-col">
            <h4 className="text-sm font-bold text-slate-400 mb-4 uppercase tracking-wider">Metrics Breakdown</h4>
            <div className="flex-1 h-64">
              {radarData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={radarData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748B" fontSize={11} tickLine={false} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px' }}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={40}>
                      {radarData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-500">
                  Assessments required to generate breakdown data.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
