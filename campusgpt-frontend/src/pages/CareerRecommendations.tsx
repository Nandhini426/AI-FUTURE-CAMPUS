import React, { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowLeft, 
  Map, 
  TrendingUp, 
  Briefcase,
  Layers,
  ChevronRight,
  Compass,
  MessageSquare
} from 'lucide-react';
import Layout from '../components/Layout';
import API from '../services/api';

interface CareerRecommendation {
  career_name: string;
  suitability_percentage: number;
  why_it_matches: string;
  future_scope: string;
  required_skills: string[];
  learning_roadmap: string[];
}

interface AssessmentData {
  ikigai_score: number;
  recommendations: CareerRecommendation[];
}

const CareerRecommendations: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [assessment, setAssessment] = useState<AssessmentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCareerIndex, setActiveCareerIndex] = useState(0);

  useEffect(() => {
    // 1. If we have data passed through the navigation state, use it immediately
    if (location.state?.data) {
      setAssessment(location.state.data);
      setLoading(false);
      return;
    }

    // 2. Otherwise, load the latest assessment from user's history
    const fetchLatestAssessment = async () => {
      try {
        const response = await API.get('/api/ikigai/history');
        if (response.data?.success && response.data.data.length > 0) {
          const latest = response.data.data[0];
          const parsed = JSON.parse(latest.careerRecommendations);
          setAssessment(parsed);
        } else {
          setError('No completed assessments found.');
        }
      } catch (err) {
        setError('Failed to load assessment history.');
      } finally {
        setLoading(false);
      }
    };
    fetchLatestAssessment();
  }, [location.state]);

  if (loading) {
    return (
      <Layout>
        <div className="flex flex-col gap-6 animate-pulse">
          <div className="h-16 bg-slate-800/40 rounded-2xl w-2/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-96">
            <div className="bg-slate-800/40 rounded-3xl col-span-1"></div>
            <div className="bg-slate-800/40 rounded-3xl col-span-2"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !assessment || !assessment.recommendations || assessment.recommendations.length === 0) {
    return (
      <Layout>
        <div className="glass-panel p-10 rounded-3xl text-center space-y-6 max-w-xl mx-auto mt-12 border border-slate-800/60">
          <Compass className="w-16 h-16 text-slate-500 mx-auto animate-pulse" />
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-200">No Assessment Found</h3>
            <p className="text-sm text-slate-400">You must complete the IKIGAI assessment to generate career matches.</p>
          </div>
          <Link 
            to="/ikigai" 
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-bold shadow-neon transition-all"
          >
            Start IKIGAI Assessment
          </Link>
        </div>
      </Layout>
    );
  }

  const activeCareer = assessment.recommendations[activeCareerIndex];

  const handleStartAnalysis = (careerName: string, skills: string[]) => {
    // Navigate directly to Skill Gap page and pass the career goal
    navigate('/skills', { 
      state: { 
        careerGoal: careerName, 
        currentSkills: skills.slice(0, 2).join(', ') // Seed with a couple of related skills
      } 
    });
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-400">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              AI MATCHES GENERATED
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Your Custom Career Pathways</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 bg-slate-800/60 border border-slate-800 rounded-xl text-xs text-slate-300">
              IKIGAI Alignment: <span className="text-blue-400 font-bold">{assessment.ikigai_score}%</span>
            </div>
            <Link 
              to="/ikigai" 
              className="px-4 py-2 bg-slate-850 hover:bg-slate-800 border border-slate-700/60 text-slate-300 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Retake Assessment
            </Link>
          </div>
        </div>

        {/* Career Grid Selector & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Side Selector List */}
          <div className="space-y-4 col-span-1">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Top Career Matches</h3>
            <div className="space-y-3">
              {assessment.recommendations.map((rec, idx) => {
                const isActive = idx === activeCareerIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveCareerIndex(idx)}
                    className={`w-full text-left p-5 rounded-2xl glass-panel border transition-all flex justify-between items-center gap-4 ${
                      isActive 
                        ? 'border-blue-500/50 bg-blue-600/10 shadow-neon' 
                        : 'border-slate-800/80 hover:bg-slate-800/40 hover:border-slate-700/80'
                    }`}
                  >
                    <div className="space-y-1 truncate">
                      <h4 className={`text-sm font-bold truncate ${isActive ? 'text-blue-400' : 'text-slate-200'}`}>
                        {rec.career_name}
                      </h4>
                      <p className="text-[10px] text-slate-400">Match probability: {rec.suitability_percentage}%</p>
                    </div>
                    <ChevronRight className={`w-5 h-5 shrink-0 transition-transform ${
                      isActive ? 'text-blue-400 translate-x-1' : 'text-slate-500'
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* AI Coach Suggestion CTA */}
            <div className="glass-panel p-5 rounded-2xl border border-violet-500/20 bg-violet-500/5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
                  <MessageSquare className="w-4.5 h-4.5" />
                </div>
                <h4 className="text-xs font-bold text-slate-200">Got Confusion or Fear?</h4>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                If you feel stressed about these options or confused, you can open CampusGPT directly to receive emotional coaching and personalized next steps.
              </p>
              <Link 
                to="/chat" 
                className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold text-center block transition-all shadow-md"
              >
                Chat with Career Coach
              </Link>
            </div>
          </div>

          {/* Active Career Detail Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800/80 flex flex-col gap-6">
              {/* Header Details */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-800/50">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Recommendation Detail</span>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-100">{activeCareer.career_name}</h3>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <span className="text-[9px] text-slate-500 uppercase block">Suitability</span>
                    <span className="text-lg font-extrabold text-cyan-400">{activeCareer.suitability_percentage}%</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-600/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-neon">
                    <Briefcase className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Why it matches */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-violet-400" /> Why this matches you
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  {activeCareer.why_it_matches}
                </p>
              </div>

              {/* Future scope */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Future Scope & Job Outlook
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  {activeCareer.future_scope}
                </p>
              </div>

              {/* Required Skills */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-400" /> Required Competencies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeCareer.required_skills.map((skill, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-xs text-slate-300 font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Trigger for Skill Gap */}
              <div className="pt-4 border-t border-slate-800/40 flex justify-end">
                <button
                  onClick={() => handleStartAnalysis(activeCareer.career_name, activeCareer.required_skills)}
                  className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 font-bold text-xs tracking-wider uppercase transition-all shadow-neon flex items-center gap-2"
                >
                  Analyze My Skill Gaps <ChevronRight className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Roadmap Timeline */}
            <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800/80 space-y-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Map className="w-4 h-4 text-blue-400" /> Recommended Learning Roadmap
              </h4>

              <div className="relative border-l border-slate-800/80 pl-6 ml-4 space-y-8">
                {activeCareer.learning_roadmap.map((step, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle marker */}
                    <span className="absolute -left-[35px] top-0.5 w-6 h-6 rounded-full bg-slate-900 border border-blue-500 flex items-center justify-center text-[10px] font-bold text-blue-400 shadow-neon">
                      {idx + 1}
                    </span>
                    <div className="space-y-1">
                      <p className="text-sm text-slate-200 font-semibold">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CareerRecommendations;
