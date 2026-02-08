import { Metadata } from 'next';
import { TaskList } from '@/components/tasks/TaskList';

export const metadata: Metadata = {
  title: 'Tasks - TaskFlow',
  description: 'View and manage your tasks',
};

export default function TasksPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text sm:text-4xl">
            Your Tasks
          </h1>
          <p className="mt-2 text-gray-500">
            Organize, track, and accomplish your goals
          </p>
        </div>
      </div>

      {/* Task List */}
      <TaskList />
    </div>
  );
}
