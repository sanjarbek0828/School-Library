export interface Resource {
  id: number;
  title: string;
  description: string;
  type: 'pdf' | 'audio' | 'video';
  url: string;
  thumbnail: string;
  created_at: string;
}

const INITIAL_RESOURCES: Resource[] = [
  {
    id: 1,
    title: "O'tkan kunlar",
    description: "Abdulla Qodiriyning mashhur romani. O'zbek adabiyotining ilk romani hisoblanadi.",
    type: "pdf",
    url: "https://n.ziyouz.com/books/uzbek_nasri/Abdulla%20Qodiriy.%20O'tkan%20kunlar%20(roman).pdf",
    thumbnail: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop",
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    title: "Ingliz tili grammatikasi",
    description: "Boshlang'ich va o'rta darajadagilar uchun ingliz tili grammatikasi audio darsligi.",
    type: "audio",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    thumbnail: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=800&auto=format&fit=crop",
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    title: "Matematika 5-sinf",
    description: "5-sinf o'quvchilari uchun matematika fanidan video darslik. Kasrlar mavzusi.",
    type: "video",
    url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop",
    created_at: new Date().toISOString()
  },
  {
    id: 4,
    title: "Alpomish dostoni",
    description: "O'zbek xalq qahramonlik dostoni. Barcha yoshdagi kitobxonlar uchun.",
    type: "pdf",
    url: "https://n.ziyouz.com/books/uzbek_xalq_ogzaki_ijodi/Alpomish%20(doston).pdf",
    thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=800&auto=format&fit=crop",
    created_at: new Date().toISOString()
  }
];

export const storageService = {
  init() {
    if (!localStorage.getItem('resources')) {
      localStorage.setItem('resources', JSON.stringify(INITIAL_RESOURCES));
    }
    if (!localStorage.getItem('users')) {
      localStorage.setItem('users', JSON.stringify([]));
    }
  },

  // Auth
  register(username: string, password: string) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find((u: any) => u.username === username)) {
      throw new Error('Bunday foydalanuvchi nomi mavjud');
    }
    const newUser = { id: Date.now(), username, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    const sessionUser = { id: newUser.id, username: newUser.username };
    localStorage.setItem('currentUser', JSON.stringify(sessionUser));
    return sessionUser;
  },

  login(username: string, password: string) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.username === username && u.password === password);
    if (!user) {
      throw new Error('Login yoki parol xato');
    }
    const sessionUser = { id: user.id, username: user.username };
    localStorage.setItem('currentUser', JSON.stringify(sessionUser));
    return sessionUser;
  },

  logout() {
    localStorage.removeItem('currentUser');
  },

  getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },

  // Resources
  getResources(type: 'all' | 'pdf' | 'audio' | 'video' = 'all'): Resource[] {
    const resources = JSON.parse(localStorage.getItem('resources') || '[]');
    if (type === 'all') return resources;
    return resources.filter((r: Resource) => r.type === type);
  },

  getResourceById(id: number): Resource | null {
    const resources = JSON.parse(localStorage.getItem('resources') || '[]');
    return resources.find((r: Resource) => r.id === id) || null;
  }
};
