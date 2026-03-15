import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { storageService, Resource } from '../services/storage';
import { useNavigate } from 'react-router-dom';
import { LogOut, Book, Video, Headphones, Search, BookOpen, PlayCircle, FileText, Library, LayoutGrid, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [resources, setResources] = useState<Resource[]>([]);
  const [filter, setFilter] = useState<'all' | 'pdf' | 'audio' | 'video'>('all');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      try {
        if (!user) {
          navigate('/login');
          return;
        }
        const data = storageService.getResources(filter);
        setResources(data);
      } catch (err) {
        console.error(err);
        toast.error("Resurslarni yuklashda xatolik yuz berdi");
        setResources([]);
      } finally {
        setIsLoading(false);
      }
    }, 500);
  }, [filter, navigate, user]);

  const handleLogout = async () => {
    try {
      storageService.logout();
      setUser(null);
      toast.success("Tizimdan chiqdingiz");
      navigate('/login');
    } catch (err) {
      toast.error("Xatolik yuz berdi");
    }
  };

  const filteredResources = resources.filter(res => 
    res.title.toLowerCase().includes(search.toLowerCase()) || 
    res.description.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    pdf: resources.filter(r => r.type === 'pdf').length,
    audio: resources.filter(r => r.type === 'audio').length,
    video: resources.filter(r => r.type === 'video').length,
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-600 rounded-xl">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">Maktab Kutubxonasi</span>
            </div>
            <div className="flex items-center space-x-6">
              <div className="hidden md:flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-slate-700">{user?.username}</span>
              </div>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 border border-slate-200 text-sm font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all shadow-sm"
              >
                <LogOut className="h-4 w-4 md:mr-2" />
                <span className="hidden md:inline">Chiqish</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Welcome Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-indigo-600 rounded-3xl p-8 md:p-12 mb-8 text-white shadow-xl shadow-indigo-200 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-48 h-48 bg-indigo-400 opacity-20 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Assalomu alaykum, {user?.username}! 👋
            </h1>
            <p className="text-indigo-100 text-lg max-w-2xl mb-8">
              Bugun nima o'rganamiz? Kutubxonamizda siz uchun eng yaxshi kitoblar, audio va video darsliklar jamlangan.
            </p>
            
            {/* Stats Row */}
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 flex items-center gap-4">
                <div className="p-3 bg-red-500/20 rounded-xl text-red-200"><Book className="w-6 h-6" /></div>
                <div>
                  <div className="text-2xl font-bold">{filter === 'all' ? stats.pdf : resources.filter(r=>r.type==='pdf').length}</div>
                  <div className="text-indigo-200 text-sm font-medium">Kitoblar</div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 flex items-center gap-4">
                <div className="p-3 bg-amber-500/20 rounded-xl text-amber-200"><Headphones className="w-6 h-6" /></div>
                <div>
                  <div className="text-2xl font-bold">{filter === 'all' ? stats.audio : resources.filter(r=>r.type==='audio').length}</div>
                  <div className="text-indigo-200 text-sm font-medium">Audiolar</div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 flex items-center gap-4">
                <div className="p-3 bg-blue-500/20 rounded-xl text-blue-200"><Video className="w-6 h-6" /></div>
                <div>
                  <div className="text-2xl font-bold">{filter === 'all' ? stats.video : resources.filter(r=>r.type==='video').length}</div>
                  <div className="text-indigo-200 text-sm font-medium">Videolar</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Controls Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          {/* Filters */}
          <div className="flex space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            {[
              { id: 'all', label: 'Barchasi', icon: LayoutGrid, color: 'text-slate-600' },
              { id: 'pdf', label: 'Kitoblar', icon: Book, color: 'text-red-500' },
              { id: 'audio', label: 'Audiolar', icon: Headphones, color: 'text-amber-500' },
              { id: 'video', label: 'Videolar', icon: Video, color: 'text-blue-500' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setFilter(item.id as any)}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap inline-flex items-center transition-all ${
                  filter === item.id 
                    ? 'text-indigo-700 bg-indigo-50 shadow-sm border border-indigo-100' 
                    : 'text-slate-600 bg-white border border-slate-200 hover:bg-slate-50'
                }`}
              >
                <item.icon className={`h-4 w-4 mr-2 ${filter === item.id ? 'text-indigo-600' : item.color}`} />
                {item.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative max-w-md w-full md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent sm:text-sm transition-all shadow-sm"
              placeholder="Resurslarni qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm animate-pulse">
                <div className="bg-slate-200 aspect-video rounded-xl mb-4"></div>
                <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-slate-200 rounded w-1/2 mb-4"></div>
                <div className="h-10 bg-slate-200 rounded-xl w-full"></div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredResources.map((resource) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={resource.id} 
                  className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
                >
                  <div className="relative aspect-video bg-slate-100 overflow-hidden">
                    <img 
                      src={resource.thumbnail} 
                      alt={resource.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <PlayCircle className="w-12 h-12 text-white opacity-90" />
                    </div>
                    <div className="absolute top-3 right-3">
                      {resource.type === 'pdf' && <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-white/90 backdrop-blur-sm text-red-600 shadow-sm"><FileText className="w-3.5 h-3.5 mr-1.5"/> PDF</span>}
                      {resource.type === 'audio' && <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-white/90 backdrop-blur-sm text-amber-600 shadow-sm"><Headphones className="w-3.5 h-3.5 mr-1.5"/> Audio</span>}
                      {resource.type === 'video' && <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-white/90 backdrop-blur-sm text-blue-600 shadow-sm"><Video className="w-3.5 h-3.5 mr-1.5"/> Video</span>}
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-slate-900 line-clamp-1 mb-1 group-hover:text-indigo-600 transition-colors">{resource.title}</h3>
                    <p className="text-sm text-slate-500 line-clamp-2 flex-grow leading-relaxed">{resource.description}</p>
                    <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center text-xs text-slate-400 font-medium">
                        <Clock className="w-3.5 h-3.5 mr-1" />
                        {new Date(resource.created_at).toLocaleDateString()}
                      </div>
                      <button 
                        onClick={() => navigate(`/resource/${resource.id}`)}
                        className="inline-flex justify-center items-center px-4 py-2 text-sm font-semibold rounded-lg text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors"
                      >
                        Ochish
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {filteredResources.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="col-span-full py-16 text-center bg-white rounded-3xl border border-slate-200 border-dashed"
              >
                <Library className="mx-auto h-16 w-16 text-slate-300 mb-4" />
                <h3 className="text-lg font-bold text-slate-900">Resurs topilmadi</h3>
                <p className="mt-2 text-slate-500 max-w-sm mx-auto">Siz izlayotgan ma'lumot bo'yicha hech narsa topilmadi. Boshqa qidiruv so'zini kiritib ko'ring.</p>
                <button onClick={() => {setSearch(''); setFilter('all');}} className="mt-6 px-6 py-2 bg-indigo-50 text-indigo-600 font-semibold rounded-xl hover:bg-indigo-100 transition-colors">
                  Filtrlarni tozalash
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </main>
    </div>
  );
}
