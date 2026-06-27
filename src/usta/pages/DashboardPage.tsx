import { motion } from 'framer-motion';
import StatisticsPanel from '../components/StatisticsPanel';
import WorkflowPanel from '../components/WorkflowPanel';
import UpcomingTasksTable from '../components/UpcomingTasksTable';
import AnalyticsPanel from '../components/AnalyticsPanel';

export default function DashboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="p-6 space-y-6"
    >
      <h1 className="text-3xl font-bold text-white mb-6">Asosiy Panel</h1>
      
      <div className="grid grid-cols-[1fr_380px] gap-6">
        <StatisticsPanel />
        <WorkflowPanel />
      </div>
      
      <div className="grid grid-cols-2 gap-6 h-[300px]">
        <UpcomingTasksTable />
        <AnalyticsPanel />
      </div>
    </motion.div>
  );
}
