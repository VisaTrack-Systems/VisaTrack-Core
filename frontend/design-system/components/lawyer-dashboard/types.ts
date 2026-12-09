/** types: types implementation. */

export type DashboardCase = {
  id: string;
  clientName: string;
  caseType: string;
  status: string;
  lastUpdate: string;
  priority: string;
  isFlagged?: boolean;
  createdAt?: string;
  updatedAt?: string;
  nextDeadline: string;
};

export type ActivityItem = {
  action: string;
  client: string;
  detail: string;
  time: string;
  type: 'document' | 'reminder' | 'payment' | 'milestone';
};

export type DashboardStats = {
  activeCases: number;
  totalUsers: number;
  upcomingMilestones: number;
  completedCases: number;
};
