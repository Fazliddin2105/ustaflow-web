import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  currentUser: {
    id: '1',
    name: 'Фарход Юсупов',
    email: 'farkhod@ustaflow.uz',
    role: 'owner', // owner, dispatcher, usta, customer
    avatar: '👨‍💼',
      avatarUrl: 'https://i.pravatar.cc/80?img=8',
    phone: '+998 91 234-56-78',
    company: 'UstaFlow',
  },
  isAuth: true,
  login: (email, password) => {
    set({ isAuth: true });
  },
  logout: () => {
    set({ isAuth: false, currentUser: null });
  },
  switchRole: (role) => {
    set((state) => ({
      currentUser: { 
        ...state.currentUser, 
        role,
        name: role === 'owner' ? 'Фарход Юсупов' : 
              role === 'dispatcher' ? 'Акбар Ходжаев' :
              role === 'usta' ? 'Rustam Akbarov' :
              'Alisher Yo\'ldashev',
        avatar: role === 'owner' ? '👨‍💼' :
                role === 'dispatcher' ? '👨‍💻' :
                role === 'usta' ? '👨‍🔧' :
                '👤',
        avatarUrl: role === 'owner' ? 'https://i.pravatar.cc/96?img=15' :
                  role === 'dispatcher' ? 'https://i.pravatar.cc/96?img=32' :
                  role === 'usta' ? 'https://i.pravatar.cc/96?img=53' :
                  'https://i.pravatar.cc/96?img=25'
      }
    }));
  }
}));
