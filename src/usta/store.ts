import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type TaskStatus = 'pending' | 'accepted' | 'in-progress' | 'completed';
export type PaymentStatus = 'unpaid' | 'paid';
export type PaymentMethod = 'cash' | 'card';
export type NavigationStatus = 'not_started' | 'navigating' | 'arrived' | 'working' | 'completed';
export type ThemeMode = 'blackblue' | 'white';

export interface LatLng {
  lat: number;
  lng: number;
}

export interface Task {
  id: string;
  customerId: string;
  customerName: string;
  address: string;
  serviceType: string;
  price: number;
  eta: number;
  distance: number;
  status: TaskStatus;
  lat: number;
  lng: number;
  destinationLat: number;
  destinationLng: number;
}

export interface Workflow {
  id: string;
  title: string;
  completed: boolean;
  time?: string;
}

export interface Payment {
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
}

export interface NavigationState {
  status: NavigationStatus;
  progress: number;
  rerouted: boolean;
  userPosition: LatLng;
  routeCoordinates: [number, number][];
  etaRemaining: number;
  distanceRemaining: number;
  currentInstruction: string;
  instructions: string[];
}

interface TaskStore {
  currentTask: Task | null;
  upcomingTasks: Task[];
  workflows: Workflow[];
  payment: Payment;
  navigation: NavigationState;
  themeMode: ThemeMode;
  activePage: string;
  userStats: {
    rating: number;
    monthlyEarnings: number;
    completedJobs: number;
  };
  setCurrentTask: (task: Task | null) => void;
  acceptTask: (taskId: string) => void;
  rejectTask: (taskId: string) => void;
  startTask: () => void;
  completeStep: (stepId: string) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  confirmPayment: () => void;
  setActivePage: (page: string) => void;
  toggleThemeMode: () => void;
  startNavigation: () => void;
  stepNavigation: () => void;
  markArrived: () => void;
  completeNavigationTask: () => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
}

const initialWorkflows: Workflow[] = [
  { id: '1', title: 'Vazifani boshlash', completed: false },
  { id: '2', title: 'Mijozga borish', completed: false },
  { id: '3', title: 'Xizmat ko\'rsatish', completed: false },
  { id: '4', title: 'Xizmatni yakunlash', completed: false },
  { id: '5', title: 'To\'lovni tasdiqlash', completed: false },
];

const initialTask: Task = {
  id: 'task-1',
  customerId: 'cust-1',
  customerName: 'Joriy Vazifa',
  address: 'Navigatv va ilokatiya, Toshkent',
  serviceType: 'Konditsioner Servisi - Freon',
  price: 1250,
  eta: 10,
  distance: 2.5,
  status: 'pending',
  lat: 41.2995,
  lng: 69.2401,
  destinationLat: 41.3125,
  destinationLng: 69.2488,
};

const toRoute = (task: Task, rerouted = false): [number, number][] => {
  const start: [number, number] = [task.lat, task.lng];
  const destination: [number, number] = [task.destinationLat, task.destinationLng];

  if (!rerouted) {
    return [start, destination];
  }

  const detour: [number, number] = [
    (task.lat + task.destinationLat) / 2 + 0.003,
    (task.lng + task.destinationLng) / 2 - 0.002,
  ];

  return [start, detour, destination];
};

const interpolatePosition = (task: Task, progress: number): LatLng => ({
  lat: task.lat + (task.destinationLat - task.lat) * progress,
  lng: task.lng + (task.destinationLng - task.lng) * progress,
});

const getInstruction = (progress: number, rerouted: boolean, status: NavigationStatus): string => {
  if (status === 'arrived') return 'Manzilga yetib keldingiz';
  if (status === 'working') return 'Xizmat bajarilmoqda';
  if (status === 'completed') return 'Vazifa muvaffaqiyatli yakunlandi';
  if (status !== 'navigating') return 'Navigatsiyani boshlashga tayyor';

  if (rerouted && progress > 0.45) return 'Yo\'l yangilandi: yangi marshrut bo\'ylab harakatlaning';
  if (progress < 0.25) return 'To\'g\'ri davom eting';
  if (progress < 0.5) return 'Chapga buriling';
  if (progress < 0.75) return 'O\'ngga buriling';
  return 'Manzilga 1-2 daqiqa qoldi';
};

const createInitialNavigation = (task: Task): NavigationState => ({
  status: 'not_started',
  progress: 0,
  rerouted: false,
  userPosition: { lat: task.lat, lng: task.lng },
  routeCoordinates: toRoute(task),
  etaRemaining: task.eta,
  distanceRemaining: task.distance,
  currentInstruction: 'Navigatsiyani boshlashga tayyor',
  instructions: [
    'To\'g\'ri davom eting',
    'Chapga buriling',
    'O\'ngga buriling',
    'Manzilga yaqinlashdingiz',
  ],
});

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
  currentTask: initialTask,
  upcomingTasks: [
    {
      id: 'task-2',
      customerId: 'cust-2',
      customerName: 'Steen Karlerien',
      address: 'Toshkent, Yunusobod',
      serviceType: 'Konditsioner Servisi',
      price: 1250,
      eta: 20,
      distance: 5.2,
      status: 'pending',
      lat: 41.3217,
      lng: 69.2856,
      destinationLat: 41.3347,
      destinationLng: 69.2925,
    },
    {
      id: 'task-3',
      customerId: 'cust-3',
      customerName: 'Morio Sotian',
      address: 'Toshkent, Mirabad',
      serviceType: 'Konditsioner Servisi',
      price: 1250,
      eta: 35,
      distance: 8.1,
      status: 'pending',
      lat: 41.2745,
      lng: 69.1978,
      destinationLat: 41.2845,
      destinationLng: 69.2078,
    },
  ],
  workflows: initialWorkflows,
  payment: { amount: 1250, method: 'cash', status: 'unpaid' },
  navigation: createInitialNavigation(initialTask),
  themeMode: 'white',
  activePage: 'asosiy',
  userStats: {
    rating: 4.9,
    monthlyEarnings: 3750,
    completedJobs: 125,
  },

  setCurrentTask: (task) =>
    set(() => ({
      currentTask: task,
      workflows: initialWorkflows.map((item) => ({ ...item })),
      payment: task
        ? {
            amount: task.price,
            method: 'cash',
            status: 'unpaid',
          }
        : { amount: 0, method: 'cash', status: 'unpaid' },
      navigation: task
        ? createInitialNavigation(task)
        : {
            status: 'not_started',
            progress: 0,
            rerouted: false,
            userPosition: { lat: 41.2995, lng: 69.2401 },
            routeCoordinates: [],
            etaRemaining: 0,
            distanceRemaining: 0,
            currentInstruction: 'Vazifa tanlang',
            instructions: [],
          },
    })),

  acceptTask: (taskId) =>
    set((state) => {
      if (state.currentTask?.id === taskId) {
        return {
          currentTask: { ...state.currentTask, status: 'accepted' },
          workflows: [
            { ...state.workflows[0], completed: true, time: new Date().toLocaleTimeString() },
            ...state.workflows.slice(1),
          ],
        };
      }
      return {};
    }),

  rejectTask: (taskId) =>
    set((state) => {
      if (state.currentTask?.id === taskId) {
        const nextTask = state.upcomingTasks[0];
        return {
          currentTask: nextTask || null,
          upcomingTasks: state.upcomingTasks.slice(1),
          workflows: initialWorkflows.map((item) => ({ ...item })),
          payment: nextTask
            ? { amount: nextTask.price, method: 'cash', status: 'unpaid' }
            : { amount: 0, method: 'cash', status: 'unpaid' },
          navigation: nextTask
            ? createInitialNavigation(nextTask)
            : {
                status: 'not_started',
                progress: 0,
                rerouted: false,
                userPosition: { lat: 41.2995, lng: 69.2401 },
                routeCoordinates: [],
                etaRemaining: 0,
                distanceRemaining: 0,
                currentInstruction: 'Vazifa tanlang',
                instructions: [],
              },
        };
      }
      return {};
    }),

  startTask: () =>
    set((state) => ({
      currentTask: state.currentTask ? { ...state.currentTask, status: 'in-progress' } : null,
      workflows: [
        state.workflows[0],
        { ...state.workflows[1], completed: true, time: new Date().toLocaleTimeString() },
        ...state.workflows.slice(2),
      ],
    })),

  completeStep: (stepId) =>
    set((state) => ({
      workflows: state.workflows.map((w) =>
        w.id === stepId ? { ...w, completed: true, time: new Date().toLocaleTimeString() } : w
      ),
    })),

  setPaymentMethod: (method) =>
    set((state) => ({
      payment: { ...state.payment, method },
    })),

  confirmPayment: () =>
    set((state) => ({
      payment: { ...state.payment, status: 'paid' },
      currentTask: state.currentTask ? { ...state.currentTask, status: 'completed' } : null,
      navigation: {
        ...state.navigation,
        status: 'completed',
        progress: 1,
        etaRemaining: 0,
        distanceRemaining: 0,
        currentInstruction: 'Vazifa muvaffaqiyatli yakunlandi',
      },
    })),

  setActivePage: (page) => set({ activePage: page }),

  toggleThemeMode: () =>
    set((state) => ({
      themeMode: state.themeMode === 'blackblue' ? 'white' : 'blackblue',
    })),

  startNavigation: () =>
    set((state) => {
      if (!state.currentTask || state.navigation.status !== 'not_started') {
        return {};
      }

      return {
        currentTask: { ...state.currentTask, status: 'in-progress' },
        workflows: state.workflows.map((w) =>
          w.id === '1' || w.id === '2'
            ? { ...w, completed: true, time: new Date().toLocaleTimeString('uz-UZ') }
            : w
        ),
        navigation: {
          ...state.navigation,
          status: 'navigating',
          currentInstruction: 'To\'g\'ri davom eting',
        },
      };
    }),

  stepNavigation: () =>
    set((state) => {
      const { currentTask, navigation } = state;
      if (!currentTask || navigation.status !== 'navigating') {
        return {};
      }

      const nextProgress = Math.min(1, navigation.progress + 0.03);
      const shouldReroute = !navigation.rerouted && nextProgress >= 0.45;
      const nextStatus: NavigationStatus = nextProgress >= 1 ? 'arrived' : 'navigating';
      const nextPosition = interpolatePosition(currentTask, nextProgress);
      const nextDistance = Number((currentTask.distance * (1 - nextProgress)).toFixed(1));
      const nextEta = Math.max(0, Math.ceil(currentTask.eta * (1 - nextProgress)));

      return {
        navigation: {
          ...navigation,
          status: nextStatus,
          progress: nextProgress,
          rerouted: shouldReroute ? true : navigation.rerouted,
          routeCoordinates: shouldReroute ? toRoute(currentTask, true) : navigation.routeCoordinates,
          userPosition: nextPosition,
          distanceRemaining: nextDistance,
          etaRemaining: nextEta,
          currentInstruction: getInstruction(nextProgress, shouldReroute || navigation.rerouted, nextStatus),
        },
      };
    }),

  markArrived: () =>
    set((state) => {
      if (!state.currentTask || state.navigation.status !== 'navigating') {
        return {};
      }

      return {
        navigation: {
          ...state.navigation,
          status: 'arrived',
          progress: 1,
          userPosition: {
            lat: state.currentTask.destinationLat,
            lng: state.currentTask.destinationLng,
          },
          etaRemaining: 0,
          distanceRemaining: 0,
          currentInstruction: 'Manzilga yetib keldingiz',
        },
      };
    }),

  completeNavigationTask: () =>
    set((state) => {
      if (!state.currentTask) {
        return {};
      }

      if (state.navigation.status === 'arrived') {
        return {
          navigation: {
            ...state.navigation,
            status: 'working',
            currentInstruction: 'Xizmat jarayoni boshlandi',
          },
          workflows: state.workflows.map((w) =>
            w.id === '3' ? { ...w, completed: true, time: new Date().toLocaleTimeString('uz-UZ') } : w
          ),
        };
      }

      if (state.navigation.status === 'working') {
        return {
          currentTask: { ...state.currentTask, status: 'completed' },
          navigation: {
            ...state.navigation,
            status: 'completed',
            currentInstruction: 'Vazifa muvaffaqiyatli yakunlandi',
          },
          workflows: state.workflows.map((w) =>
            w.id === '4' ? { ...w, completed: true, time: new Date().toLocaleTimeString('uz-UZ') } : w
          ),
        };
      }

      return {};
    }),

  updateTaskStatus: (taskId, status) =>
    set((state) => {
      const updatedUpcomingTasks = state.upcomingTasks.map((task) =>
        task.id === taskId ? { ...task, status } : task
      );

      if (state.currentTask?.id === taskId) {
        return {
          currentTask: { ...state.currentTask, status },
          upcomingTasks: updatedUpcomingTasks,
        };
      }

      return { upcomingTasks: updatedUpcomingTasks };
    }),
    }),
    {
      name: 'ustaflow-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        themeMode: state.themeMode,
      }),
    }
  )
);
