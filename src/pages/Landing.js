import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Church, Heart, Users, BookOpen, Gift, Music, 
  ArrowRight, Star, CheckCircle, Sparkles, Zap
} from 'lucide-react';
import Button from '../components/Common/Button';

const Landing = () => {
  const navigate = useNavigate();

  const benefits = [
    {
      icon: Heart,
      title: 'Pamoja na Familia',
      description: 'Kuwa sehemu ya jamii kubwa ya waumini na kusambaza upendo',
      gradient: 'from-red-500/20 to-pink-500/20',
      borderColor: 'border-red-200'
    },
    {
      icon: BookOpen,
      title: 'Kujifunza Kiroho',
      description: 'Uangalifu wa kibiblia na mafunzo ya kiroho kila siku',
      gradient: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-200'
    },
    {
      icon: Users,
      title: 'Vikundi vya Ushiriki',
      description: 'Kuungana na vikundi mbalimbali kwa huduma na uhusiano',
      gradient: 'from-purple-500/20 to-pink-500/20',
      borderColor: 'border-purple-200'
    },
    {
      icon: Gift,
      title: 'Msaada wa Jamii',
      description: 'Pata msaada katika nyakati za mahitaji na taabu',
      gradient: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-200'
    },
    {
      icon: Music,
      title: 'Nyimbo na Sifa',
      description: 'Kugombea pamoja katika kulia na nyimbo za roho',
      gradient: 'from-yellow-500/20 to-orange-500/20',
      borderColor: 'border-yellow-200'
    },
    {
      icon: Sparkles,
      title: 'Umoja na Amani',
      description: 'Jamii ya kweli inayosegezeana na upendo',
      gradient: 'from-indigo-500/20 to-blue-500/20',
      borderColor: 'border-indigo-200'
    }
  ];

  const testimonials = [
    {
      name: 'Maria',
      role: 'Mwanachama',
      text: 'Nimeona mabadiliko makubwa katika maisha yangu tangu nijisajili',
      avatar: 'ðŸ‘©â€ðŸ¦±'
    },
    {
      name: 'Juma',
      role: 'Mwanachama',
      text: 'Jamii hii inasaidia sana kwa wakati wa hatari na kushindwa',
      avatar: 'ðŸ‘¨â€ðŸ’¼'
    },
    {
      name: 'Asha',
      role: 'Mwanachama',
      text: 'Upendo na uungano unaopatikana hapa si ajabu yoyote',
      avatar: 'ðŸ‘©'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Add animation styles */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>

      {/* Navbar */}
      <nav className="relative bg-black/30 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/')}>
              <div className="p-2 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg">
                <Church className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">KKKT KIPUNGUNI "B"</h1>
                <p className="text-xs text-blue-300">Dayosisi ya Mashariki na Pwani</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => navigate('/login')}
                variant="outline"
                className="text-sm border-white/20 hover:bg-white/10 text-white"
              >
                Ingia
              </Button>
              <Button
                onClick={() => navigate('/register-enhanced')}
                className="text-sm bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
              >
                Jisajili
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-full text-sm text-blue-300 flex items-center gap-2 w-fit">
                <Sparkles className="h-4 w-4" />
                Karibu kwenye Kanisa lako
              </span>
            </div>
            
            <h2 className="text-5xl sm:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Jamii Yenye
              </span>
              <br />
              <span className="bg-gradient-to-r from-pink-400 via-red-400 to-orange-400 bg-clip-text text-transparent">
                Upendo Halisi
              </span>
            </h2>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              KKKT Kipunguni "B" ni muungano wa waumini wanaokutakiana, wanaojitokeza kwa upendo mkubwa, 
              namuzi mwembamba na huduma kwa Kristo.
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3 group">
                <div className="p-2 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg mt-1 group-hover:scale-110 transition-transform">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white">Huduma za Roho</p>
                  <p className="text-sm text-gray-400">Mafunzo na upendo kila siku</p>
                </div>
              </div>
              <div className="flex items-start gap-3 group">
                <div className="p-2 bg-gradient-to-br from-blue-400 to-cyan-600 rounded-lg mt-1 group-hover:scale-110 transition-transform">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white">Vikundi vya Ushiriki</p>
                  <p className="text-sm text-gray-400">Kuungana na vikundi mbalimbali</p>
                </div>
              </div>
              <div className="flex items-start gap-3 group">
                <div className="p-2 bg-gradient-to-br from-purple-400 to-pink-600 rounded-lg mt-1 group-hover:scale-110 transition-transform">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white">Msaada wa Jamii</p>
                  <p className="text-sm text-gray-400">Pole katika wakati wa matatizo</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={() => navigate('/register-enhanced')}
                className="flex items-center justify-center gap-2 py-4 px-8 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold rounded-lg transition-all transform hover:scale-105 hover:shadow-2xl"
              >
                Jisajili Sasa
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button
                onClick={() => navigate('/login')}
                className="flex items-center justify-center gap-2 py-4 px-8 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg border border-white/20 transition-all transform hover:scale-105"
              >
                Nimejiajili Tayari
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl blur-3xl opacity-20"></div>
            <div className="relative bg-gradient-to-br from-blue-500/40 to-purple-600/40 backdrop-blur-md rounded-3xl p-8 text-white border border-white/10 hover:border-white/30 transition-all transform hover:scale-105 shadow-2xl">
              <div className="absolute -top-6 -right-6 p-4 bg-gradient-to-br from-pink-500 to-red-500 rounded-2xl">
                <Zap className="h-8 w-8 text-white" />
              </div>
              
              <Church className="h-16 w-16 mb-6 opacity-90" />
              <h3 className="text-3xl font-bold mb-4">
                Muungano Wenye Upendo
              </h3>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Tunapokutana pamoja, tunajenga umma unaolingana na Kristo, 
                unastawi katika upendo, amani, na rehema.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 hover:translate-x-2 transition-transform">
                  <Star className="h-5 w-5 text-yellow-300" />
                  <span>Huduma kila Sabato na Ijumaa</span>
                </div>
                <div className="flex items-center gap-3 hover:translate-x-2 transition-transform">
                  <Star className="h-5 w-5 text-yellow-300" />
                  <span>Vikundi vya Ushiriki Mbalimbali</span>
                </div>
                <div className="flex items-center gap-3 hover:translate-x-2 transition-transform">
                  <Star className="h-5 w-5 text-yellow-300" />
                  <span>Mafunzo ya Roho Kila Wiki</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Kwa Nini Kuji Jua Hapa?
              </span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Tutakupea huduma zote za kiroho na jamii iliyoonyesha upendo halisi na unamuzi wa juu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={idx}
                  className={`bg-gradient-to-br ${benefit.gradient} backdrop-blur-md p-8 rounded-2xl border ${benefit.borderColor} hover:border-white/30 transition-all transform hover:scale-105 hover:shadow-xl group`}
                >
                  <div className="bg-gradient-to-br from-blue-400 to-purple-600 p-4 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-300">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Maneno ya Wanajama
              </span>
            </h2>
            <p className="text-lg text-gray-400">
              Sikiliza jinsi wanajama wanakamatiana na jamii hii
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div 
                key={idx}
                className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-all transform hover:scale-105 hover:shadow-xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-sm text-blue-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-center shadow-2xl overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/10"></div>
            <div className="relative">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Je, Uko Tayari?
              </h2>
              <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
                Jisajili leo na kuwa sehemu ya jamii hii ya upendo, unamuzi na huduma. 
                Tunasubiri kukukaribisha ndani ya umma!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate('/register-enhanced')}
                  className="py-4 px-10 bg-white text-purple-600 font-bold rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 hover:shadow-lg"
                >
                  Jisajili Sasa
                </Button>
                <Button
                  onClick={() => navigate('/login')}
                  className="py-4 px-10 text-white font-bold border-2 border-white bg-transparent hover:bg-white/20 rounded-lg transition-all transform hover:scale-105"
                >
                  Ingia kwenye Akaunti
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-md border-t border-white/10 text-gray-300 py-12 px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg">
                  <Church className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold text-white text-lg">KKKT KIPUNGUNI "B"</span>
              </div>
              <p className="text-sm text-gray-400">
                Dayosisi ya Mashariki na Pwani
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Haraka ya Haraka</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => navigate('/register-enhanced')} className="hover:text-blue-400 transition text-left bg-none border-none cursor-pointer">Jisajili</button></li>
                <li><button onClick={() => navigate('/login')} className="hover:text-blue-400 transition text-left bg-none border-none cursor-pointer">Ingia</button></li>
                <li><a href="mailto:info@kkkt.co.tz" className="hover:text-blue-400 transition">Wasiliana Nasi</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Wasiliana Nasi</h4>
              <p className="text-sm text-gray-400">
                ðŸ“§ info@kkkt.co.tz<br/>
                ðŸ“± +255 XXX XXX XXX<br/>
                ðŸ“ Kipunguni, Pwani
              </p>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
            <p>Â© 2026 KKKT KIPUNGUNI "B". Haki zote zimehifadhiwa.</p>
            <p className="mt-2">Mfumo wa Usimamizi wa Kanisa v1.0</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
