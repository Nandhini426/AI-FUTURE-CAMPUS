import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  Award, 
  Globe2, 
  Coins, 
  ArrowLeft, 
  ArrowRight,
  BrainCircuit,
  Compass
} from 'lucide-react';
import Layout from '../components/Layout';
import API from '../services/api';

interface IkigaiFormInputs {
  whatYouLove: string;
  whatYouAreGoodAt: string;
  whatWorldNeeds: string;
  careerGoals: string;
}

const IkigaiAssessment: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const navigate = useNavigate();

  const { register, handleSubmit, watch, trigger, formState: { errors } } = useForm<IkigaiFormInputs>({
    defaultValues: {
      whatYouLove: '',
      whatYouAreGoodAt: '',
      whatWorldNeeds: '',
      careerGoals: '',
    }
  });

  const formData = watch();

  const handleNext = async () => {
    let isValid = false;
    if (step === 1) isValid = await trigger('whatYouLove');
    else if (step === 2) isValid = await trigger('whatYouAreGoodAt');
    else if (step === 3) isValid = await trigger('whatWorldNeeds');
    
    if (isValid) {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const onSubmit = async (data: IkigaiFormInputs) => {
    setLoading(true);
    setApiError(null);
    try {
      const response = await API.post('/api/ikigai/assess', data);
      if (response.data?.success) {
        // Redirect and pass the generated career recommendations JSON payload
        const recommendationsStr = response.data.data;
        const recommendationsObj = JSON.parse(recommendationsStr);
        navigate('/recommendations', { state: { data: recommendationsObj } });
      } else {
        setApiError('Failed to parse career recommendations');
      }
    } catch (err: any) {
      setApiError(err.response?.data?.message || 'Server error. Please ensure Spring Boot and Gemini are configured.');
    } finally {
      setLoading(false);
    }
  };

  const stepDetails = [
    {
      title: "What do you love?",
      subtitle: "Passions, hobbies, and activities that make you lose track of time.",
      icon: Heart,
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/30",
      field: "whatYouLove",
      placeholder: "e.g. I love building things, designing website layouts, reading tech blogs, drawing animations, and playing strategy video games...",
      hints: ["What hobbies do you do for fun?", "What subjects are you naturally curious about?", "What issues do you search up in your free time?"]
    },
    {
      title: "What are you good at?",
      subtitle: "Your talents, strengths, skills, and areas where you excel.",
      icon: Award,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
      border: "border-violet-500/30",
      field: "whatYouAreGoodAt",
      placeholder: "e.g. I have strong logical problem solving, good visual design skills, basic understanding of Javascript/HTML, and communicate ideas clearly in teams...",
      hints: ["What activities come easily to you?", "What do friends or teachers ask you for help with?", "What software or technical skills do you have?"]
    },
    {
      title: "What does the world need?",
      subtitle: "Problems in society or industries that you want to contribute to solving.",
      icon: Globe2,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/30",
      field: "whatWorldNeeds",
      placeholder: "e.g. Better educational access for students, automated tools for small businesses, and environmental conservation apps...",
      hints: ["What global or local problems annoy you?", "What industries are growing fast that interest you?", "What positive footprint do you want to leave?"]
    },
    {
      title: "What can sustain you?",
      subtitle: "Your career goals, target income, and financial/future aspirations.",
      icon: Coins,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      field: "careerGoals",
      placeholder: "e.g. I want to earn a competitive starting salary in tech, work in a remote or hybrid model, and have opportunities to lead engineering teams...",
      hints: ["What is your target yearly starting income?", "Do you prefer a stable corporate job, or a fast-paced startup?", "What is your target work-life balance?"]
    }
  ];

  const currentStepInfo = stepDetails[step - 1];
  const CurrentIcon = currentStepInfo.icon;
  const progressPercent = step * 25;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-200">IKIGAI Assessment</h2>
            <p className="text-xs text-slate-400">Uncover career clarity by mapping the intersection of your life's four pillars.</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-400">
            <span>Step {step} of 4: {currentStepInfo.title}</span>
            <span>{progressPercent}% Complete</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500 transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {apiError && (
          <div className="p-3 bg-rose-500/20 border border-rose-500/50 rounded-xl text-rose-300 text-xs text-center">
            {apiError}
          </div>
        )}

        {/* Form Wizard Card */}
        <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800/80 shadow-neon flex flex-col relative overflow-hidden">
          {loading && (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center gap-4">
              <BrainCircuit className="w-16 h-16 text-blue-400 animate-spin" />
              <div className="text-center space-y-1">
                <h4 className="font-bold text-slate-200">Analyzing Your IKIGAI Profile...</h4>
                <p className="text-xs text-slate-500">Gemini is aligning your passions with career roadmaps.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Section Identifier */}
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${currentStepInfo.bg} border ${currentStepInfo.border} flex items-center justify-center ${currentStepInfo.color}`}>
                    <CurrentIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-200">{currentStepInfo.title}</h3>
                    <p className="text-xs text-slate-400">{currentStepInfo.subtitle}</p>
                  </div>
                </div>

                {/* Input box */}
                <div>
                  <textarea
                    placeholder={currentStepInfo.placeholder}
                    className="w-full h-40 p-4 rounded-xl glass-input text-sm resize-none"
                    {...register(currentStepInfo.field as keyof IkigaiFormInputs, {
                      required: "This section cannot be empty. Tell us a bit about yourself!",
                    })}
                  />
                  {errors[currentStepInfo.field as keyof IkigaiFormInputs] && (
                    <p className="text-rose-400 text-xs mt-1">
                      {errors[currentStepInfo.field as keyof IkigaiFormInputs]?.message}
                    </p>
                  )}
                </div>

                {/* Hints / Prompts */}
                <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-800/40 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Helpful Prompts:</span>
                  <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside font-light">
                    {currentStepInfo.hints.map((hint, idx) => (
                      <li key={idx}>{hint}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex justify-between items-center pt-4 border-t border-slate-800/40">
              <button
                type="button"
                onClick={handlePrev}
                disabled={step === 1}
                className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl border border-slate-700/60 hover:bg-slate-800 transition-all ${
                  step === 1 ? 'opacity-40 cursor-not-allowed' : ''
                }`}
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-2 text-xs font-semibold px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 shadow-md transition-all text-white"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex items-center gap-2 text-xs font-bold px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-neonPurple hover:scale-105 transition-all text-white"
                >
                  Generate Alignment <Compass className="w-4 h-4 animate-spin-slow" />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default IkigaiAssessment;
