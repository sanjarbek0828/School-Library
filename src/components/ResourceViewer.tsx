import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { storageService, Resource } from '../services/storage';
import { ArrowLeft, BookOpen, Headphones, Video, Download, Info, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function ResourceViewer() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [resource, setResource] = useState<Resource | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Simulate network delay
    setTimeout(() => {
      try {
        const found = storageService.getResourceById(Number(id));
        setResource(found);
      } catch (err) {
        console.error(err);
        toast.error("Resursni yuklashda xatolik");
        setResource(null);
      } finally {
        setLoading(false);
      }
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Resurs topilmadi</h2>
        <button onClick={() => navigate('/')} className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors">
          Bosh sahifaga qaytish
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col font-sans text-slate-200">
      {/* Header */}
      <header className="bg-[#1e293b]/80 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/')}
                className="inline-flex items-center p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-700/50 focus:outline-none transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="ml-4 flex items-center border-l border-slate-700 pl-4">
                {resource.type === 'pdf' && <BookOpen className="h-5 w-5 text-red-400 mr-2.5" />}
                {resource.type === 'audio' && <Headphones className="h-5 w-5 text-amber-400 mr-2.5" />}
                {resource.type === 'video' && <Video className="h-5 w-5 text-blue-400 mr-2.5" />}
                <h1 className="text-sm font-semibold text-slate-200 line-clamp-1">{resource.title}</h1>
              </div>
            </div>
            {resource.type === 'pdf' && (
              <a 
                href={resource.url} 
                download
                className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
              >
                <Download className="w-4 h-4 mr-2" /> Yuklab olish
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Viewer Content */}
      <main className="flex-grow flex flex-col lg:flex-row max-w-[1600px] mx-auto w-full">
        
        {/* Main Media Area */}
        <div className="flex-grow flex flex-col bg-black relative">
          <div className="flex-grow flex items-center justify-center relative min-h-[50vh] lg:min-h-[calc(100vh-64px)]">
            {resource.type === 'pdf' && (
              <iframe
                src={resource.url}
                className="w-full h-full min-h-[70vh] lg:min-h-full border-0 bg-white"
                title={resource.title}
              />
            )}
            {resource.type === 'video' && (
              <video
                controls
                autoPlay
                className="w-full h-full max-h-[85vh] object-contain"
                poster={resource.thumbnail}
              >
                <source src={resource.url} type="video/mp4" />
                Sizning brauzeringiz video formatini qo'llab-quvvatlamaydi.
              </video>
            )}
            {resource.type === 'audio' && (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-8">
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-amber-500/20 blur-3xl rounded-full"></div>
                  <img 
                    src={resource.thumbnail} 
                    alt={resource.title} 
                    className="relative w-64 h-64 object-cover rounded-full shadow-2xl mb-12 border-4 border-slate-700/50"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <div className="w-full max-w-2xl bg-slate-800/50 backdrop-blur-md p-6 rounded-3xl border border-slate-700/50 shadow-xl">
                  <audio controls autoPlay className="w-full custom-audio">
                    <source src={resource.url} type="audio/mpeg" />
                    Sizning brauzeringiz audio formatini qo'llab-quvvatlamaydi.
                  </audio>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Details */}
        <div className="w-full lg:w-[400px] xl:w-[450px] flex-shrink-0 bg-[#1e293b] border-l border-slate-700/50 overflow-y-auto">
          <div className="p-6 lg:p-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                  {resource.type}
                </span>
                <span className="flex items-center text-xs text-slate-400">
                  <Clock className="w-3.5 h-3.5 mr-1" />
                  {new Date(resource.created_at).toLocaleDateString()}
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-6 leading-tight">{resource.title}</h2>
              
              <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50">
                <h3 className="flex items-center text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">
                  <Info className="w-4 h-4 mr-2 text-indigo-400" />
                  Tavsif
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {resource.description}
                </p>
              </div>

              {resource.type === 'pdf' && (
                <div className="mt-6 sm:hidden">
                  <a 
                    href={resource.url} 
                    download
                    className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
                  >
                    <Download className="w-4 h-4 mr-2" /> Faylni yuklab olish
                  </a>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
