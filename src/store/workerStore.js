import { create } from 'zustand';

const dummyWorkers = [
  {
    id: '1',
    name: 'Rustam Akbarov',
    specialty: 'Motorning ta\'mirlash',
    status: 'active', // active, inactive, on_job
    latitude: 41.2995,
    longitude: 69.2401,
    rating: 4.8,
    completedJobs: 145,
    phone: '+998 91 111-11-11',
    avatar: '👨‍🔧',
  },
  {
    id: '2',
    name: 'Mirjalol Bekmurotov',
    specialty: 'Santexnika',
    status: 'active',
    latitude: 41.3051,
    longitude: 69.2404,
    rating: 4.6,
    completedJobs: 98,
    phone: '+998 91 222-22-22',
    avatar: '🔧',
  },
  {
    id: '3',
    name: 'Davron Hamroyev',
    specialty: 'Elektrosim',
    status: 'on_job',
    latitude: 41.3156,
    longitude: 69.2481,
    rating: 4.9,
    completedJobs: 156,
    phone: '+998 91 333-33-33',
    avatar: '⚡',
  },
  {
    id: '4',
    name: 'Sardor Karimov',
    specialty: 'Motorning ta\'mirlash',
    status: 'inactive',
    latitude: 41.2874,
    longitude: 69.2210,
    rating: 4.5,
    completedJobs: 87,
    phone: '+998 91 444-44-44',
    avatar: '👨‍💼',
  },
];

export const useWorkerStore = create((set) => ({
  workers: dummyWorkers,

  getWorkersBySpecialty: (specialty) => {
    return dummyWorkers.filter(w => w.specialty === specialty && w.status !== 'inactive');
  },

  getAvailableWorkers: () => {
    return dummyWorkers.filter(w => w.status === 'active');
  },

  updateWorkerLocation: (workerId, latitude, longitude) => {
    set((state) => ({
      workers: state.workers.map((worker) =>
        worker.id === workerId
          ? { ...worker, latitude, longitude }
          : worker
      ),
    }));
  },

  updateWorkerStatus: (workerId, status) => {
    set((state) => ({
      workers: state.workers.map((worker) =>
        worker.id === workerId
          ? { ...worker, status }
          : worker
      ),
    }));
  },
}));
